# Editor's cell — Edition 09, row 5 — **FAIL WITH ITEMS, REPAIRED IN-RUN, THEN PASS**

**Piece** `2026-12-14-dubai-cares-framework-only-one-is-searchable`
*(was `…-only-one-is-text` until this cell)*
**Cell 3, taken 2026-12-14 (Asia/Dubai) by the content run — the same run that briefed and drafted it,
which 2026-09-06 permits, because that binding falls on the VERIFIER and not on the Editor.**

---

## THE CONTROL, FIRST

Every cited register was re-fetched at this cell, independently of the two cells before it, and **every
byte length and both digests reproduced exactly**:

| register | status | bytes | matches the earlier cells |
|---|---|---:|---|
| `/about/` | 200 | 55,703 | yes |
| `/ar/about/` | 200 | 72,747 | yes |
| `/our-work/research/` | 200 | 43,176 | yes |
| `/` | 200 | 45,178 | yes |
| `/ar/` | 200 | 47,433 | yes |
| English framework PDF | 200 | 182,756 | yes, and `sha256 df6d6ba7…4e41683` |
| Arabic framework PDF | 200 | 729,158 | yes, and `sha256 06c462bc…8c3e05408` |

**Nineteen quoted textual spans were checked against the fresh fetches with their expected occurrence
counts and ALL NINETEEN reproduce**, including the four that must count **zero**: the phonetic `الغرج`
(zero on the Arabic register), the Arabic file's address on the English front page (zero), and the English
file's address on the Arabic front page (zero). `دبي العطاء` returns exactly **45**, as the commissioning
cell recorded.

*So nothing in this verdict is a disagreement about what the registers serve.*

---

## THE DEFECT, AND IT IS IN THE PIECE'S OWN CENTRAL TABLE

**`/Differences` arrays are not absent from either file. The draft said they were zero in both, the recon
said so, the brief said so, and the published-facing table printed `0 | 0`.**

Counted at this cell over **both byte populations** rather than one:

| key | English raw | English inflated | Arabic raw | Arabic inflated |
|---|---:|---:|---:|---:|
| `/ToUnicode` | 0 | **1** | 0 | **0** |
| `/Differences` | **2** | 0 | **3** | 0 |
| `/Type0` | 0 | 1 | 0 | 0 |
| `/MediaBox` | 0 | 2 | 0 | 2 |
| `/Type /Page` | 0 | 2 | 0 | 2 |
| `/FontFile2` | 2 | 0 | **0** | 0 |
| `/FontFile3` | 3 | 0 | **6** | 0 |

**ONE INSTRUMENT DEFECT PRODUCES BOTH HALVES OF THIS TABLE'S SURPRISE, AND IT IS THE SIERRA LEONE ROW'S
LESSON AT A SECOND ADDRESS THREE DAYS LATER.** Font descriptor objects in these two files are **not**
inside object streams; page and font dictionaries **are**. So a search of the inflated population alone
returns zero for `/Differences`, and a search of the raw population alone returns zero for `/ToUnicode`,
`/Type0`, `/MediaBox` and `/Type /Page`. **The commissioning cell searched one population and reported its
silence as the document's.** Ruling #163, for the second time in one edition and the second time in one
week — *an instrument's silence about a property it does not reach is not evidence the property is absent.*

### What the three Arabic tables actually are

Two of them are the Arabic faces' **complete code-to-glyph-name maps**, and both begin at code 1:

| | codes named | Arabic names | **positional** |
|---|---:|---:|---:|
| larger Arabic face | 121 | 116 | **76** |
| smaller Arabic face | 91 | 89 | **63** |
| **total** | **212** | **205** | **139** |

Codes 1 to 6 of the larger: `seeninitialarabic`, `ainfinalarabic`, `sadarabic`, `beharabic`, `wawarabic`,
`lamalefhamzabelowisolatedarabi`. Codes 1 to 6 of the smaller: `behmedialarabic`, `nooninitialarabic`,
`zahmedialarabic`, `meemarabic`, `rehfinalarabic`, `seeninitialarabic`. The third table is the ordinary
Latin supplement, 128 names from `breve` and `caron`, and the English file carries the identical one
beside a single-entry table for `hyphen.case`.

### And the recovery then SUCCEEDED

Decoding every one of the Arabic file's 614 plain text operations through the `/Differences` map returns
**Arabic**: the operands the English file renders as `Flexible, Adaptable & Scalable` come out as `مرن`
and `قابل للتكيف`. **The earlier attempt, which read each code as a position in the font's own charset
instead, returned 328 Arabic-shaped runs out of 614 and not one word** — the two attempts are reported
side by side in the body and in the annotation, because the failed one is the kind that reads like a
success.

**So the finding is narrower than the draft's and it is better.** The recovery needs a step no reader's
tool performs: **139 of the 205 Arabic names mark POSITION**, and Arabic's ordinary spelling does not, so
anything extracted from this file is spelled in shapes. This desk collapsed each family of positional names
onto its single letter by hand before a word could be read. **A search box is handed the file's own
spelling and the reader types the ordinary one, so the search returns nothing — which is the same outcome
the draft reported, for a reason the draft had wrong.**

---

## THE FIVE TESTS

| test | verdict |
|---|---|
| **1. Is every figure read, not composed?** | **PASS after repair.** The two zeroes were composed from one population's silence. Every structural figure in the body and in both PDF annotations is now a count over raw **and** inflated bytes, re-measured here. |
| **2. Does the piece say only what it read?** | **PASS after repair.** The draft said the Arabic file withholds which code selects which glyph. It does not. Repaired in the body, in both PDF annotation entries, in the recon and in the brief. |
| **3. Is every hedge in the source in the sentence?** | **PASS.** The Arabic file's CONTENTS remain unread and unclaimed; the two recovered words are quoted as a decode of two operands and not as a reading of the document. |
| **4. Is the Arabic edition composable from this?** | **PASS, with a note.** The spine no longer depends on a word this desk cannot render: `/Differences`, `/ToUnicode` and the glyph names stay in Latin under #28a. |
| **5. Would a reader be misled?** | **FAIL before repair, PASS after.** A reader of the first draft would have learned that the Arabic file has no key at all. It has one, in the uncompressed part of the same file. |

---

## REPAIRS APPLIED IN-RUN, AND WHERE

| # | what | where |
|---|---|---|
| 1 | `/Differences` row `0 \| 0` → `2 \| 3`, relabelled *encoding tables* | body comparison table |
| 2 | the *what it withholds* section replaced by *what each file says about its own marks*, with both maps' counts and the successful decode | body |
| 3 | lead and dek rewritten: both files hold their words, only one spells them as a search box asks | body, frontmatter |
| 4 | **title and slug changed**, `only-one-is-text` → `only-one-is-searchable`, `arabicVersion` with them | frontmatter, filename |
| 5 | `ZERO '/Differences' ARRAYS` → `TWO` and `THREE`, in both PDF entries | annotation |
| 6 | the whole withholding passage of the Arabic entry replaced with the two errors, their one cause, both decode attempts and the positional-name count | annotation |
| 7 | the closing figure note rewritten: *how many codes a table names and how many of those names carry a position* | body |
| 8 | the recon's sections 3 and 9 and the brief's ruling 1 | recon, brief |

**Nothing else in the piece moved.** The twenty-nine seconds, the four seconds, the two `/Title` strings,
the byte and inflated lengths, the operation counts, the `/Lang` absence, the address asymmetry with this
desk's own 404, the research page's one naming sentence and the fenced seventeen-and-eighteen all
reproduced at this cell and are untouched.

---

## WHAT THIS CELL HANDS FORWARD

1. **Cell 4 composes the Arabic edition under the new slug**,
   `2026-12-14-dubai-cares-framework-only-one-is-searchable`, and the Arabic title must be composed and not
   translated from the new English one.
2. **Cell 6 is owed to a run that is neither this one nor cell 4's** (2026-09-06). It should re-count
   `/Differences` and `/ToUnicode` over both populations itself; **this cell's own figures are two
   populations deep and one desk wide.**
3. **No claim about the Arabic document's CONTENTS is in the piece and none may be added.** Two operands
   were decoded to establish that decoding works; that is not a reading.
4. **A ruling is earned and is not filed here**, because filing moves four counts and a register family:
   *a structural count over a compressed format is a count over a population, and a format that compresses
   some of its own dictionaries and not others has two.* Offered to the weekly review.

**CELL 3 CLOSED. 3 of 8.**
