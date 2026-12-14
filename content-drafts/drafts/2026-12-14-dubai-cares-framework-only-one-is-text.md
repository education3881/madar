---
title: "One framework, two languages, and only one of them is text"
dek: "Dubai Cares published its global education framework twice, half a minute apart, in English and in Arabic. The English edition is searchable text. The Arabic edition is a drawing of words."
date: 2026-12-14
country: United Arab Emirates
region: Middle East
level: K-12
themes: [access, government-led programs, statistics]
type: curated
edition: 9
related:
  - 2026-12-08-china-ai-literacy-framework-two-warnings
  - 2026-11-26-uae-pisa-2025-all-three-lists
  - 2026-05-27-uae-madrasa-tiktok
  - 2026-05-31-qatar-humanity-spark-strategy
  - 2026-12-07-china-preschool-records-thirteen-grounds
contains_composites: false
arabicVersion: 2026-12-14-dubai-cares-framework-only-one-is-text
sources:
  - title: "PLACEHOLDER - the annotation is written at this cell and is below."
    url: "https://www.dubaicares.ae/"
approved: false
---

**Dubai Cares publishes its Framework for Global Education Transformation in two editions, English and
Arabic. The two files were made by one application on one evening, twenty-nine seconds apart. Only the
English one is text.**

Search the English PDF for a word printed on its own first page and the word is found. Search the Arabic
PDF for a word printed on its own first page and nothing is found, because there is nothing in that file
for a search box to look at. The same is true of copying a sentence out of it, and of asking a screen
reader to read it aloud.

This piece makes no claim about what either document says. One of the two cannot be read by this desk at
all, so the comparison is unavailable in both directions. The claim is about what each document **is**.

## The same document twice

The two files agree on almost everything a file can agree on. Both are `%PDF-1.6`. Both are two pages.
Both carry the identical `/MediaBox` of `0.0 0.0 1434.33 1009.13` - the same sheet, to the hundredth of a
point. Both name `Adobe PDF library 17.00` as their producer and `Adobe Illustrator 29.1 (Macintosh)` as
their creator. Both record their own making in the same timezone, `+04'00'`, which is Dubai's.

They were created on the evening of 1 May 2025, **twenty-nine seconds apart**, and saved the next morning
**four seconds apart**. The Arabic was created first. Their internal titles differ by three letters:
`Framework Accordion Map_ENG (Final` and `Framework Accordion Map_ARB (Final`.

## The one difference

| | English | Arabic |
|---|---|---|
| bytes served | 182,756 | 729,158 |
| bytes when the streams are expanded | 392,482 | 2,443,400 |
| `/ToUnicode` maps | **1** | **0** |
| `/Differences` arrays | 0 | 0 |
| encodings named | `Identity-H`, `WinAnsiEncoding` | `WinAnsiEncoding` |
| font types embedded | `Type0`, `CIDFontType2`, `TrueType`, `Type1` | `Type1` |
| embedded font programs | 2 TrueType, 3 compact | **6 compact, 0 TrueType** |
| text-drawing operations | 227 plain, 182 kerned | 614 plain, 25 kerned |

A `/ToUnicode` map is the part of a PDF that says which character each mark on the page stands for. It is
what a search box reads, what a copy operation reads, and what a screen reader reads. The English file has
one. The Arabic file has none.

Pull the text-drawing operands out of each file and the difference stops being a table of properties and
becomes something anybody can see. The English operands, joined in the order the file draws them, begin:

> `Dubai Cares F r ame w ork f or Global E du c ation T r ans f ormation Flexible, Adaptable & Scalable
> K-12 system HIGHER EDUCATION EMPLOYMENT TVET ENTREPRENEURSH`

That is the document's own title and its first headings, read without any key. The spacing inside the
words is kerning: the file moves the cursor between letters, so a phrase arrives split across operands and
has to be joined before it can be searched. Every English phrase quoted in this piece was joined first.

The Arabic operands, in the same place in the same kind of file, begin:

> `\002\001\177\f\033\032\005  \201\025\215\f\217\033  \220\023\007\235\005`

Those are not letters. They are positions in a table of drawings.

## What the Arabic file does say, and what it withholds

It would be easy, and wrong, to stop there and say the Arabic file carries no key at all. This desk said
exactly that, in writing, before it tried.

The Arabic file embeds six font subsets, and each one carries a **charset**: a list that names every
drawing it contains. Two of the six are the Arabic faces, and their names are not arbitrary. They come
from a standard vocabulary that records both the letter and its position in a word - so the
127-drawing subset opens `space`, `quotedbl`, `period`, `slash`, `colon`, `seeninitialarabic`,
`ainfinalarabic`, `sadarabic`, `beharabic`, `wawarabic`, and the 96-drawing subset opens with four marks
of punctuation and then `behmedialarabic`, `nooninitialarabic`, `zahmedialarabic`, `meemarabic`,
`rehfinalarabic`. **The file does say which drawing is which letter, and in which of the letter's four
forms.**

What it does not say is which of the numbers in its own text stream selects which drawing. Each Arabic
subset declares a table for exactly that purpose and **each table is two bytes long and declares zero
entries**. The file-level encoding named on those fonts is `WinAnsiEncoding`, a table of Latin
characters, and it cannot be the real answer, because the numbers the text stream actually uses are
outside it.

So the chain breaks in the middle. Drawing to letter: stated. Number to drawing: absent.

This desk tried the obvious guess anyway - read each number as a position in the charset - and reports
it as a failure rather than leaving it unattempted. Over all 614 of the Arabic file's plain text
operations, **328 produced four or more Arabic letters and not one produced a word.** The output is
Arabic-shaped and meaningless. That is the only kind of failed decode that can be mistaken for a
successful one, which is why it is printed here with its own count beside it.

None of this changes what happens to a reader. A search box, a copy and a screen reader all read the
`/ToUnicode` map, and the Arabic file does not have one. What changes is the reason, which is now the one
the bytes give rather than the one this desk assumed.

Both files leave `/Lang` unset. Neither declares what language it is in. Nothing is inferred from that
here; it was not tested.

## Two files, two addresses, and no route between them

The two editions do not sit beside each other. The English is at
`files/6417/4616/3190/Dubai_Cares_Framework_2025_-_English.pdf` and the Arabic at
`files/9017/4616/3394/Dubai_Cares_Framework_2025_-_Arabic.pdf`. The English front page links the English
file. The Arabic front page links the Arabic one. Neither page links both.

This desk's first attempt to find the Arabic file assumed the two would be siblings and asked for the
Arabic name under the English directory. **That address returns 404.** The real one was read off the
Arabic page's own markup. The 404 is a fact about the guess and not about the organisation - but the
guess is the one an English-reading visitor would make, and there is no route from the English page to
the Arabic file for anybody to follow instead.

## Why this document and not another

Dubai Cares names this framework on a second page of its own register, in running prose, once. A thought
leadership piece on its research page was, in the organisation's own words, `developed under the Framework
for Global Education Transformation and amplified through platforms like the RewirEd Summit and the
Transforming Education Summit (TES)`. The framework is the thing the organisation builds its own account
of its work on top of, and it is the newest thing of its kind on the register: the server dates both
editions to 2 May 2025 and nothing has stood beside them since.

The organisation describes itself in the present tense at `https://www.dubaicares.ae/about/`, which names
`Dr. Tariq Al Gurg Chief Executive Officer at Dubai Cares and Vice-Chairman of its Board of Directors` and
dates him itself: appointed chief executive in 2009 and vice-chairman in July 2021. The Arabic edition of
that same page names him too.

## One more thing the page says about itself

The chief executive's message on that page says the organisation began `Seventeen years ago`. Sixty words
later, in the same unbroken block of text, it says `For the past 18 years, Dubai Cares ... has been
delivering programs`. The page states its own beginning twice, both times as 2007. The Arabic edition of
the page carries the same pair. It is recorded here and nothing is built on it.

## A note on every figure above

Every number in this piece is about reading rather than about education. Byte lengths, counts of streams
and fonts, timestamps, the size of a table inside a font. Not one of them is a figure about a child, a
school or a learning outcome, and this piece does not reach for one it did not read. What it reports is a
document, published by an organisation whose subject is education, that an Arabic reader cannot search.

---

## HAND-OFF (not published)

```
dek: 188/200          MEASURED, not asserted
title: 58/100         MEASURED, not asserted
EN prose words: 1,281, counted over the body with the comparison table excluded
annotation == sentence: 0 of N - THE ANNOTATION IS NOT WRITTEN
named humans - gender read from register: 1 of 1 (Al Gurg, the page prints "he was appointed")
acronyms in the body: TVET (quoted from the English PDF's own operands, NOT expanded - #101), TES
  (expanded by the register's own sentence, which prints "Transforming Education Summit (TES)")
cross-language pairs: 1 (the two framework editions), printed together by the owner: NO - and that
  absence IS the finding
editorial futures: 0
character counts printed in the body: 0, counted - brief ruling 8
figures about education in the body: 0, deliberately - brief ruling 9
```

**WHAT THIS CELL OWES ITS SUCCESSOR, STATED RATHER THAN LEFT:**

1. **The `sources[]` annotation is a PLACEHOLDER and must be written in full before cell 3.** Every
   measurement in the body is in the recon
   (`content-drafts/recon/2026-12-14-ed09-dubai-cares-framework-first-party-read.md`, sections 1 to 10)
   with its hour and its instrument; the annotation is a transcription job, not a re-measurement, and
   ruling #167 governs the digests: both PDFs are fixed documents with stable byte lengths and both sha256
   values are declared in the recon.
2. **Both PDFs must be re-fetched at the next cell and their byte lengths and digests compared** against
   182,756 / `df6d6ba7c231caa6a6e72e2a51710dd545ed53ffe723f0544c8634fba4e41683` and 729,158 /
   `06c462bcc341aa92b4a3a2c1430ed2ae2be3a86007e86ade7cc19e38c3e05408`.
3. **The Arabic PDF's text is NOT read and must stay unread** (brief ruling 1). No claim in any later cell
   may say what the Arabic edition contains.
4. **The rails are priced from disk at this cell and ALL FIVE targets were confirmed `approved: true` in
   BOTH editions:** `china-ai-literacy-framework-two-warnings` room 0, `uae-pisa-2025-all-three-lists`
   room 0, `uae-madrasa-tiktok` room **2**, `qatar-humanity-spark-strategy` room **2**,
   `china-preschool-records-thirteen-grounds` room **2**. **Six permissible reciprocal slots across three
   targets**, which is six times the inbound limb's minimum - re-count on the flip day.
5. **The vocabulary bill is ZERO**: `United Arab Emirates` and all three themes are already in
   `web/src/lib/i18n-geo.ts`, checked at this cell.
