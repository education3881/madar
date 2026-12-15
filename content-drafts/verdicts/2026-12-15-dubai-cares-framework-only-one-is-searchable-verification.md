# Verification verdict — `2026-12-14-dubai-cares-framework-only-one-is-searchable`

**Edition 09, row 5. Cell 6.** Verifier, 2026-12-15 (Asia/Dubai), by the **EVENING content run** —
**the FOURTH desk on this row**, which is what the row was shaped for. Cells 1 to 3 at the morning
content run of 12-14, cell 4 at that day's afternoon run, cell 5 at the 12-15 afternoon run. **Drafter
≠ verifier holds structurally**: this desk wrote none of the four cells and had not read the row before
this one.

## RESULT: **FAIL WITH ITEMS → four items, all four repaired in-run → RE-VERIFIED PASS**

Three of the four are in **served prose**, in both editions. One is in the English annotation.

---

## 0. THE SECOND CHANNEL, AND IT IS A WHOLE RE-EXTRACTION

#27 asks for every load-bearing figure confirmed twice by different routes. For this piece the figures
*are* the documents, so the second channel is an **independently written extractor**: both PDFs
re-fetched at this desk, inflated with `zlib`, and every property in the piece's comparison table
re-derived from the bytes rather than re-read from the recon.

**Both files reproduce exactly, which discharges hand-off item 2:**

| | served bytes | sha256 | `Last-Modified` |
|---|---:|---|---|
| English | **182,756** | `df6d6ba7c231caa6a6e72e2a51710dd545ed53ffe723f0544c8634fba4e41683` | Fri, 02 May 2025 05:19:50 GMT |
| Arabic | **729,158** | `06c462bcc341aa92b4a3a2c1430ed2ae2be3a86007e86ade7cc19e38c3e05408` | Fri, 02 May 2025 05:23:14 GMT |

Both identical to the figures the annotation declares. **#167 is correctly applied rather than
excepted**: these are fixed uploads and their measure does not move between readings — now observed
across three fetches on two days.

**And every one of the comparison table's sixteen cells reproduced**, independently:

- `%PDF-1.6` both · **2** `/Type /Page` both · `/MediaBox` `0.0 0.0 1434.33 1009.13` both, identical
- `/Producer` `Adobe PDF library 17.00` both · `/Creator` `Adobe Illustrator 29.1 (Macintosh)` both
- expanded streams **392,482** and **2,443,400**
- `/ToUnicode` **1** and **0** · `/Differences` **2** and **3** · `/Lang` **0 occurrences in both files**
- encodings: `Identity-H` 1 + `WinAnsiEncoding` 4 in the English, `Identity-H` **0** + `WinAnsiEncoding` 6
  in the Arabic
- font programs: `/FontFile2` **2** and **0**, `/FontFile3` **3** and **6**
- text-drawing operators: **227** `Tj` and **182** `TJ` in the English, **614** `Tj` and **25** `TJ` in the
  Arabic — and split by content stream, the Arabic is 264 + 6 on its first page and 350 + 19 on its second,
  which sums to the published pair

**The two clocks reproduce with their direction** — `CreationDate` `D:20250501205834+04'00'` (Arabic) and
`D:20250501205903+04'00'` (English) is **29 seconds**, Arabic first; `ModDate` `…083818` and `…083822` is
**4 seconds**, Arabic first. Both gaps and both directions are as the body states.

**The Arabic operand opening reproduces byte for byte.** `\002\001\177\f\033\032\005 \201\025\215\f\217\033
\220\023\007\235\005` decodes to `\x02\x01\x7f\x0c\x1b\x1a\x05`, `\x81\x15\x8d\x0c\x8f\x1b`,
`\x90\x13\x07\x9d\x05` — nineteen bytes, every octal escape correct. **The English operand opening
reproduces too**, `Dubai Cares F r ame w ork f or Global E du c ation T r ans f ormation Flexible,
Adaptable & Scalable K-12 system HIGHER EDUCATION EMPLOYMENT TVET ENTREPRENE…`, joined in draw order as
the body says it must be.

**And the figures the 12-15 Arabic gate re-derived were re-derived AGAIN here, at a fourth depth, because
they have been wrong once at each of the first two.** The three `/Differences` tables, from a fresh
extractor:

| | codes named | Arabic letter names | positional |
|---|---:|---:|---:|
| larger Arabic face | **121** | **121** | **82** |
| smaller Arabic face | **91** | **91** | **65** |
| the third table | 128 | **0** | 0 |

**212 and 147 confirmed.** The third table is the Latin `WinAnsi` set — `breve`, `caron`, `Agrave`,
`.notdef` — which is the body's *two of the three are the Arabic faces* confirmed from the other side.
The first six codes of each face reproduce **in order**, exactly as the body prints them. And the
annotation's own 205 / 139 arithmetic checks out completely: **116 + 89** names contain the string
`arabic`, and **76 + 63** positional names end in it, which is 82 − 6 and 65 − 2.

**The 404 reproduces** — the guessed sibling path under the English directory returns **http 404** today;
the real Arabic address returns 200. **The four about-page spans each occur exactly once** —
`Seventeen years ago`, `For the past 18 years`, `Since its inception in 2007`, `In September 2007` — with
**one `</p>` and one `<p>` between the first two**, confirming the cell-4 correction of *same unbroken
block*. **And the word gap reproduces on the annotation's own DECLARED ruler, which is why it is not an
item:** tokens strictly between the two spans, not counting the comma that opens the gap, is **61**; this
desk's raw count is **62 with the comma**, which is the figure the annotation itself publishes as the
alternative. *An annotation that declares its ruler and both of its readings cannot be caught out by a
fourth desk, and this is the first figure on this row that survived without comment.*

---

## ITEM 1 — **QUOTATION (#46). A quoted span the register does not print, in three places.**

The body prints the two files' internal titles as

> `Framework Accordion Map_ENG (Final` and `Framework Accordion Map_ARB (Final`

and the English annotation quotes `/Title` the same way for both files. **The raw bytes are
`/Title(Framework Accordion Map_ENG \(Final\))`**, so the string the register carries is
**`Framework Accordion Map_ENG (Final)`**, closing parenthesis included. The `\)` is an escaped
parenthesis inside the string, not the terminator, and an extractor that stops at the first `)` drops it.

**The tell is in the same annotation:** `/Creator` is quoted as `Adobe Illustrator 29.1 (Macintosh)` —
*with* its parenthesis — from a literal of identical shape, `(Adobe Illustrator 29.1 \(Macintosh\))`. **One
annotation quotes two strings of one form and truncates one of them.** *A quotation defect that is
internally inconsistent is the cheapest kind to find and the easiest kind to miss, because the correct
instance reads as proof the method works.*

**Repaired** in the English body, the English annotation's two entries, and the Arabic body. The claim
built on it — *their internal titles differ by three letters* — is untouched and still true: `ENG` against
`ARB`.

---

## ITEM 2 — **TYPE / NOUN (#45) AND POPULATION (#57). A count stated against a population it was not taken over, and this is the THIRD ruler applied to this one figure in two days.**

The body read:

> **six of the 212 names depart from the convention the other 206 keep**

**212 is a count of code ENTRIES across the two Arabic tables (121 + 91). Over that population, eight
entries depart and 204 conform.** Two of the six names — `lamalefhamzaaboveisolatedarabi` and
`lamalefhamzabelowisolatedarabi` — **are named in BOTH maps**, so six distinct names occupy eight code
entries. Measured at this desk: the two tables carry **122 distinct names** and share **90** of them.

So the sentence mixed two populations in one clause and both of its numbers were wrong on the one it
named. The true pair is **8 and 204** over the entries, or **6 and 116** over the distinct names.

**This is the same figure the 12-15 Arabic gate had already corrected once for the same reason** — that
cell found the entry's two totals of 205 and 139 *came from two different rulers, one table, two rulers,
neither declared*, and rewrote them as 212 and 147. **The sentence immediately beside them kept a third
ruler**, and it survived because 212 is the correct denominator *for the positional claim in the very next
paragraph*, where *of the two faces' 212 named codes, 147 are positional* is exactly right. *One number
served two sentences; it was the population of one of them.*

**Repaired in both editions**, with the population named in the sentence rather than left to be inferred:
*Of the 212 named codes, 204 keep the convention and eight depart from it. Those eight are six distinct
names, because two of the six are named in both maps.* The six names themselves, their three causes and
the `arabic`-string disagreement are unchanged — **and the count of six is still right as a count of
names**, which is why the sentence read as sound.

---

## ITEM 3 — **SCOPE (#22) AND SEAM (#48). The piece's own framing claim is broader than its own evidence, and the counter-example is in the piece's own table.**

The lead and the closing bullet both read, in both editions:

> Search the Arabic one for a word printed on its own first page and nothing is found.

**The Arabic file's FIRST page carries 27 ASCII words of three or more letters, 23 of them distinct, drawn
from its Latin face** — the third of the three `/Differences` tables, the `WinAnsi` set this verdict
confirms above. Those words carry conventional glyph names, so they extract and they are found. Measured
by content stream: all 27 are in the first stream and the second holds none.

**The piece's own evidence refuses the sentence.** The body says *two of the Arabic file's three are the
Arabic faces*; it never draws the consequence that the third one is searchable, and the lead then claims an
emptiness that covers the whole page. *This is the seam row rather than a figure row: two true statements
in one piece, and the reader is left with the broader of them because it arrives first and in bold.*

**Repaired by narrowing, in both editions and in both places** — *an Arabic word printed on its own first
page* — and the closing bullet now says the shapes are stated **for the file's two Arabic faces**, with the
third named as the Latin one and nothing claimed beyond the two.

**The repair deliberately adds NOTHING about what the Arabic file contains.** Brief ruling 1 forbids any
claim about the Arabic document's contents, and the English words this desk extracted are contents. The
narrowing is a statement about the file's encoding tables, which the piece already makes; *the ruling bars
the piece from reporting what this desk read, and it does not bar this desk from reading it to find out
that a sentence was too wide.*

---

## ITEM 4 — **An internal contradiction in the English annotation, between its prose and its own arithmetic.**

The annotation read *all six name Arabic letters, **five of them positional***. **All six are
positional** — `alefwithfathatanfinal`, `alefwithfathatanisolated`, three `…isolatedarabi` and one
`…finalarabicX`, every one carrying `final` or `isolated`. **The annotation's own numbers already said
so**: 82 − 6 = 76 and 65 − 2 = 63 are the positional-ending counts it publishes, and both subtractions
treat all six as positional.

**Repaired**, with the arithmetic named in the entry rather than merely corrected, so the next desk can see
why the prose was the wrong half. *An entry that carries its own derivation can be checked against itself,
and this one was.*

---

## THE EIGHT AXES AND THE NON-NUMERIC ROWS

| axis | finding |
|---|---|
| vintage | **CLEAR** — both files re-fetched today, byte length, digest and `Last-Modified` identical to the commissioning read |
| direction | **CLEAR** — both timestamp gaps carry their direction and the Arabic is first in each; the body says so |
| scope | **ITEM 3** |
| position | **CLEAR** — every `/Differences` figure carries its table, and the first six codes of each face reproduce in order |
| condition | **CLEAR** — the word gap carries its declared ruler and the annotation publishes both readings |
| administration / coverage | **CLEAR** — the 404 is reported as a fact about this desk's guess and reproduces |
| funnel stage | **n/a** — no funnel figure in the piece, stated rather than left blank |
| type / noun | **ITEM 2** |

Non-numeric rows: **register (#43)** clear, every figure traced to the document it was read from ·
**quotation (#46)** → **ITEM 1** · **clock (#46)** clear, `+04'00'` carried and named as Dubai's ·
**description-date (#47)** clear · **seam (#48)** → **ITEM 3** · **re-read scope (#53)** clear, declared
in the annotation · **date referent (#62)** clear · **forced determination (#86)** clear, carried at the
hand-off · **asset prose (row I)** **NOT APPLICABLE AT THIS CELL** — there is no still and no card yet,
checked on disk rather than assumed, and cell 7 owes both.

## GUARDRAILS (#19) — the brief's seven rulings, each checked in the prose

1. **No claim resting on a string search, no claim about the Arabic document's contents** — **CARRIED, and
   strengthened by item 2's repair**, which puts the population in the sentence. The amended form is
   present: *the file carries a glyph map and no code map*. The 328-runs-and-no-word control is in both
   bodies.
2. **No WHY** — **CARRIED.** Searched: `haste`, `rush`, `budget`, `indifferen`, `oversight`, `deliberate`,
   `intention`, `neglect` all occur **zero** times in either body. The two occurrences of `because` are
   both inside item 2's repair and both explain this publication's own counting.
3. **No claim that the two documents differ or agree in content** — **CARRIED**, as an explicit paragraph
   in both editions.
4. **`/Lang` absent, nothing inferred** — **CARRIED**, and independently confirmed: `/Lang` occurs **zero**
   times in either file's raw bytes or inflated streams.
5. **The address asymmetry with this desk's own 404 in it** — **CARRIED**, and the 404 reproduces today.
6. **The seventeen-and-eighteen fenced out of the spine** — **CARRIED.** One short section, in neither
   title nor dek, and the collision with Edition 09 row 4 is avoided.
7. **#28a / #28b** — **CARRIED.** «دبي العطاء» is the organisation's own Arabic, read on its own register;
   the Arabic edition quotes it in guillemets.

## SCHEMA, RAILS AND FLAG

- **English: title 66/100, dek 188/200.** **Arabic: title 53/100, dek 173/200.** All four re-counted here
  in code points and all four reproduce to the digit.
- **`related:` — 5 slugs, every one `approved: true` in BOTH editions**, checked file by file.
- **Flag state (#18): `approved: false` in the draft, and the pair is NOT in `web/src/content/**` at all**
  — correct for a row at cell 6. **No stale `approved: true` duplicate anywhere in the content tree**,
  searched rather than assumed.
- **No still and no og card on disk**, which is cell 7's work and not a defect here.
- **Prose words after the four repairs, measured on this desk's ruler** (whitespace tokens in the body with
  table rows excluded): **EN 1,599 → 1,651, AR 1,304 → 1,337**, ratio **0.810** — which is the ratio the
  12-15 Arabic gate published, reproduced at a fourth desk, *on different absolutes, because that cell's
  ruler's exclusions are not written down anywhere a later desk can read them.* **Cell 7 should state the
  ruler, not just the number.**

## WHAT CELL 7 OWES, AND THE RAIL BILL IS PRICED HERE SO IT NEED NOT BE DISCOVERED AT CELL 8

1. The hero still and the og card, the pair placed held with both assets withheld from `dist`.
2. **The Arabic annotation does not exist yet** — the Arabic draft carries no `sources:` block. **Items 1
   and 4 were repaired in the ENGLISH annotation only**, so whoever writes the Arabic one must carry
   `(Final)` with its parenthesis and must not reintroduce *five of them positional*.
3. **The reciprocal rail bill, priced from disk today and to be RE-COUNTED on the flip day:** three
   permissible targets with two slots each — `2026-05-27-uae-madrasa-tiktok`,
   `2026-05-31-qatar-humanity-spark-strategy` and `2026-12-07-china-preschool-records-thirteen-grounds` —
   and **two at the cap of six**, `2026-12-08-china-ai-literacy-framework-two-warnings` and
   `2026-11-26-uae-pisa-2025-all-three-lists`. **`qatar-humanity-spark-strategy` is contested**: Edition 09
   rows 1 and 2 both name it and it holds two slots against three wanters. *A rail cap is a property of the
   board on the day; this is the price today and not a promise about Monday.*
4. The #114 provenance bill. **It is not yet measurable against a served body** and this row's annotation
   is unusually dense in apparatus figures, so measure it at cell 7 and pay it there — **the Chile row
   shipped twelve hours before this verdict proved that a cell-8 repair to a served annotation re-opens a
   bill paid at cell 7**, and this row's cell 8 has a declared re-read in it.

## VERDICT

**PASS**, on the re-verification after four repairs. Every load-bearing figure in this piece is now
confirmed through a second, independently-routed channel: the files re-fetched, the streams re-inflated,
the tables re-derived and the counts re-taken at a desk that wrote none of the prose. **The three served
items were each a true statement standing next to a wider one**, and in all three cases the narrower
statement was already in the piece.
