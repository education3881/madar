# Arabic Editor's gate — `2026-12-17-adek-nursery-slug-school-page`

**Cell 5. 2026-12-18 (Asia/Dubai), by the content run.** Edition 10, row 4. A different run and a
different desk from cells 1–4, as the row's own record required: cells 1 and 2 were the 12-17 daily run's
and cells 3 and 4 the 12-17 second content run's. **Cell 6 remains owed to a run that is none of those and
none of this one.**

**APPROVED, WITH TWO REPAIRS APPLIED IN-RUN, ONE OF THEM IN BOTH EDITIONS.** Every register was fetched
again at this desk, from a directory no earlier cell used, with a browser-shaped user agent and no archive
in the loop: six documents, **six 200s** — `ar_short` 132,543 bytes, `ar_long` 134,210, `en_short`
128,845, `ar_front1` 131,102, `ar_front2` 131,580, `ar_sitemap` 130,914 — plus `en_camps` 130,768 fetched
to settle one quotation cell 4 did not own.

## Ask 1 — every guillemet span re-read against bytes THIS cell fetched

Cell 4's figure reproduces **exactly** at a second desk with a second fetch: **21 spans over frontmatter
and body in 12 distinct strings, 15 literal and 6 absent**, the six being `«مخيم»`, `«صيف»` and `«عطلة»`
twice each, which the piece declares occur zero times and which must therefore be absent.

**AND THIS CELL'S OWN FIRST READING REPORTED A THIRTEENTH DISTINCT STRING AND A FALSE ABSENCE.** The
sharpest quotation in the piece is written once in the body and once in the annotation, and in the body
the markdown **wraps it across a line**, so a regular expression over the raw file read the wrapped and
unwrapped forms as two strings and reported the wrapped one absent from the register. Normalising
whitespace on **both** sides collapses them to one and it is literal. *A line break is not a character of
a quotation, and an instrument that counts it as one manufactures exactly the defect this ask exists to
catch — which is why cell 4's 12 is right and this cell's first 13 was not.*

## Ask 3 — the three declared-zero strings, re-counted on the Arabic twin

Counted on the Arabic twin of the shorter slug, in served text **and** in raw markup, with the stems as
well as the bare forms:

| string | served text | raw markup |
|---|---|---|
| `مخيم` · `مخيمات` · `المخيم` | 0 · 0 · 0 | 0 · 0 · 0 |
| `صيف` · `الصيف` | 0 · 0 | 0 · 0 |
| `عطلة` · `العطلة` | 0 · 0 | 0 · 0 |

**With a control that had to succeed** (#163, which this operation has now paid for six times): `معايير`
**6** and `المدارس` **14** on the same reading of the same bytes. *A zero from an instrument that returns
zero for everything is not a finding.*

## Ask 2 — ruling 9 judged from the Arabic side: **DISCHARGED**, and in the register's own words

An Arabic reader **cannot** come away believing the register misdescribes the framework, and the reason is
structural rather than careful: the Arabic states the fence in the framework's own Arabic name — `«إطار
معايير الرقابة والتقييم المدرسية الموحدة في دولة الإمارات»`, **verified literal against `ar_short` at this
desk** — and then says in its own grammar that the six bands are the six bands, the six standards the six
standards, all twelve items are correctly listed in both languages, and *الذي يفترق هو الكلمةُ التي
أمامها*. The claim is scoped to two editions of one page in the sentence before the finding and again in
the closing.

**And the Arabic-only refinement cell 4 declared was verified rather than accepted.** `«معايير»` occurs
**six** times in that document, counted here with every occurrence printed in context: **one is inside the
framework's own name** (occurrence 1), **two lead an enumeration of six** (occurrences 2 and 4), and the
remaining three are ordinary prose. All three of cell 4's sub-counts are reproduced.

## Ask 4 — does the Arabic carry a claim the English does not

Two, **both declared at cell 4 and both true**: the framework-name occurrence above, and the sentence that
an Arabic reader can verify the one-identity claim on the page itself where an English reader cannot.
Nothing undeclared. A figure-parity sweep over both bodies found the quantities agreeing throughout except
for three EN-only tokens, of which two are spelling conventions (`60` as `ستّين`, one `11` as `إحدى عشرة`)
and one is **the subject of repair 2 below**.

## REPAIR 1 (BOTH EDITIONS) — seven register quotations wrote a straight apostrophe where the register writes a curly one

The register serves **`Irtiqa’a` four times and `Students’` twice, and the straight forms zero times**,
counted at this desk. The English draft wrote `Irtiqa'a` **four** times and `Students'` **twice**, all
straight, in its blockquote of the register and in two annotation entries; the Arabic draft wrote
`Irtiqa'a` once in its annotation. **Every one of the seven sits inside a quotation of the register.**

**The English body contained both forms five lines apart** — line 151 writes `Irtiqa’a` curly inside an
italic quotation and line 175 writes it straight inside a blockquote of the same document — so the defect
was visible without leaving the file.

Repaired to the register's own glyph in all eight places across the two editions; straight forms now
**0 / 0** and curly **7 / 1**. *This is the class Edition 09's row 7 met at cell 7 on 2026-12-17 — three
quotation marks a register writes curly that this desk had written straight — recurring one day later in a
different row and in both editions, which is the argument for checking the glyph and not the words.* It
also pre-pays a `qa_citation_identity` cost: two of the seven are inside `sources[]` spans that the gate
compares against the register's bytes, and a straight apostrophe there reads as `absent`.

## REPAIR 2 (THE RETURN) — the two blockquotes of the ENGLISH register carried this desk's Arabic rendering and not the register's words

**This is the finding of the cell.** The section whose whole argument is that *the English spends two
words where the Arabic spends one* quoted the English document in **two blockquotes containing zero Latin
characters**. They were this desk's Arabic renderings, set in the markup this publication reserves for
served text.

**Three independent confirmations before it was called:**

1. **The register's own words**, fetched here: `6-point scale` ×1 and
   `six core standards and 17 performance indicators` ×1 in `en_short`'s served text.
2. **The draft's blockquotes**, listed: four blocks, two of them URL paths and two of them Arabic prose
   with no Latin character in either.
3. **This corpus's own convention, in two served Arabic bodies**, and it is the exact opposite:
   `2026-12-08-china-ai-literacy-framework-two-warnings` and
   `2026-12-08-china-rural-admissions-three-proofs-four-fakes` both put **the register's own characters
   inside the blockquote and the Arabic rendering in prose beneath it.**

**And the cost was measurable, not aesthetic.** A figure-parity sweep found `6` occurring **once in the
English body and zero times in the Arabic** — because `6-point scale` was rendered as `سُلَّمٍ من ستِّ
درجات`. So the two English words the finding rests on, `scale` and `standards`, **appeared nowhere in the
Arabic edition**, and the second of them had been rendered using `معايير` — *the very word the piece says
the English does not use for the bands.* An Arabic reader was asked to compare a vocabulary that was not
in front of them, against a register they could not check.

*This is the GCC class of 2026-12-02 — a quotation mark around text no register wrote, including this
desk's own Arabic rendering of an English label — and it is the second time it has arrived as a
translation presented as a quotation. The Arabic register quotations in the same section were literal to
the byte; the lapse was only in the channel that quotes the OTHER language, which is the channel no
Arabic-side check had ever been pointed at.*

**Repaired on the corpus's own pattern**: the English sentences verbatim inside the blockquotes, the
Arabic rendering beneath each, introduced by `أي:`, and one new sentence naming the two English words in
code spans — *فالكلمتان اللتان تُقيم الإنجليزيّةُ عليهما التمييزَ هما `scale` و`standards`* — with a
clause stating why the English is carried in its own letters at all: *وكلامُها منقولٌ هنا بحروفه هي، لأنّ
الدعوى عن الكلمتين اللتين تستعملهما، فلا تصحُّ على ترجمةٍ لهما.* **Both new blockquotes verified literal
against `en_short`.** The Arabic body goes **1,467 → 1,538 words**; all 71 are evidence, and this is not
padding toward the English's 1,900, which cell 3 forbade in writing.

## Verified in passing, at this desk, against its own fetches

- **`en_short`**: `<title>` and `<h1>` both the private-schools story; `og:title` and `twitter:title` both
  the nursery story, **character for character identical to each other**. The piece's central claim, from
  a second fetch with a real HTML parser.
- **`ar_short`**: `<title>`, `<h1>`, `og:title` and `twitter:title` **all four the private-schools story**.
  One identity, confirmed.
- **The shared paragraph**: `With schools closing for the summer holiday` occurs **once in `en_short` and
  once in `en_camps`** — the piece's sharpest structural finding, reproduced independently.
- `Camps` ×1 in `en_short`; `60+ camps across Abu Dhabi, Al Ain and Al Dhafra` ×1 in `en_camps`;
  `from Acceptable to Good in one academic year` ×1 in `en_short`.
- **Ruling 1 holds in the Arabic**: zero band counts, zero advancing-school counts, no total, no rate.
- Frontmatter parses as YAML in both; **EN title 66/100 dek 194/200, AR title 56/100 dek 182/200**; twelve
  source entries each; **zero raw angle brackets inside `sources[]`** in either (ruling 7).

## HANDED TO CELL 6, AND ONE OF THE TWO IS NEW

1. **`og:url` IS THE SAME STRING IN BOTH EDITIONS, AND NEITHER PIECE SAYS SO.** Parsed here on both
   documents: `https://www.adek.gov.ae/Media Centre/News/Al Saff Al Emirati A New Provision Across Private
   Nurseries` — spaces for hyphens and **no locale segment** — **identical on `en_short` and `ar_short`**.
   The English body reports this of the English document only, and the Arabic section heading says the
   Arabic edition *does not do this*, which is true of the borrowed **title** and says nothing about the
   `og:url`. **No sentence in either edition is false** — the one-identity claim is scoped to four title
   channels and all four hold — but the Arabic twin does carry an `og:url` that is neither its own address
   nor one the index declares. *A fifth head channel was read at this cell and belongs in the body or in a
   stated scope; cell 6 decides which.*
2. **`twitter:title` was unread at cell 3 and read at cells 4 and 5.** Both readings agree. Cell 6 owes it
   a third only if it disagrees with something.

**THE FLAG MAY NOT MOVE BEFORE 2026-12-28.**
