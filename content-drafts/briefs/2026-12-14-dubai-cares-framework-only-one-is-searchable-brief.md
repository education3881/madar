# Commission — Edition 09, row 5

## **One framework, two languages, and only one of them can be searched**
### slug `2026-12-14-dubai-cares-framework-only-one-is-searchable`

> **TITLE AND SLUG CHANGED AT CELL 3, 2026-12-14, and this line is the commission's record of it.** The
> brief was written as *only one of them is text* and the Editor's cell found that false: the Arabic file
> carries three `/Differences` encoding tables, two of which are its Arabic faces' complete code-to-name
> maps, and a decode through them returns Arabic. What survives is the reader's outcome and not the
> brief's reason — the names mark POSITION and ordinary Arabic spelling does not, so a search box is
> handed one spelling and the reader types another. *This file is renamed rather than left at the slug the
> piece no longer carries; the Panama row of 2026-12-14 moved five files for the same reason.*
> Verdict: `content-drafts/verdicts/2026-12-14-dubai-cares-framework-only-one-is-searchable-editor.md`.

**Commissioned 2026-12-14 (Asia/Dubai) by the content run. Cell 1. Edition 09's FIFTH row, against the
directive's floor of six, with the edition's window opening 2026-12-21.**

Recon: `content-drafts/recon/2026-12-14-ed09-dubai-cares-framework-first-party-read.md`, and the sweep
that promoted the candidate: `content-drafts/recon/2026-12-14-ed09-second-path-sweep-f-g-i.md`.
**Candidate G of the 12-12 slate, ranked SEVENTH there and promoted on measurement.**

**The title and slug were put through this edition's collision sweep before anything else was written** —
93 rows, the served corpus plus every title cell in the standing ledger — and return **zero** title
overlaps of two or more distinctive terms. The one slug-token collision is `framework` in
`2026-12-08-china-ai-literacy-framework-two-warnings`, a different edition, a different country and a
different claim. *This run spent an hour today repairing a sibling collision it found after cell 5; the
sweep now runs at cell 1.*

---

## THE FINDING

**Dubai Cares publishes one framework in two languages, and only the English edition is text.**

The two files are the same document twice: `%PDF-1.6`, **two pages each**, the identical `/MediaBox`
`0.0 0.0 1434.33 1009.13`, the same `/Producer` (`Adobe PDF library 17.00`), the same `/Creator`
(`Adobe Illustrator 29.1 (Macintosh)`), **created twenty-nine seconds apart** on the evening of 1 May 2025
and **saved four seconds apart** the next morning, both timestamped `+04'00'`.

And they differ in one thing that matters to a reader:

- the **English** carries a `/ToUnicode` CMap, names `Identity-H` among its encodings, embeds
  `Type0` / `CIDFontType2` / `TrueType` / `Type1` fonts, and **its text operands decode to 100% printable
  ASCII** — they begin `Dubai Cares F r ame w ork f or Global E du c ation T r ans f ormation`;
- the **Arabic** carries **zero** `/ToUnicode` entries and **zero** `/Differences` arrays, names only
  `WinAnsiEncoding`, embeds only `Type1` fonts in **six CFF subsets**, and **its text operands are glyph
  indices** — they begin `\002\001\177\f\033\032\005`.

**So a reader who searches the Arabic PDF for a word printed on its own page finds nothing, and a reader
who searches the English one finds it.** The same holds for copying and for a screen reader. The size
follows from it: **182,756 bytes against 729,158, and 392,482 inflated against 2,443,400.**

**And the Arabic document cannot be reached from the English page.** The two files sit under different
directories, `files/6417/4616/3190/` and `files/9017/4616/3394/`; the English front page links one, the
Arabic front page links the other, and neither links both.

---

## WHY NOW, FROM THE REGISTER ITSELF

Not from the calendar. **`https://www.dubaicares.ae/about/` answers 200 at 55,703 bytes and 25,567
characters of served text — a 45.90% text ratio, the highest any register in this edition's sweep has
returned — and it is where the organisation describes itself in the present tense.** The framework is the
document that page's whole apparatus exists to deliver, it is dated by its own server to 2 May 2025, and
nothing newer stands beside it.

---

## THE EDITOR'S STANDING CONDITION: **MET WITH NO CAVEAT, AND DATED ON THE NAME**

`https://www.dubaicares.ae/about/`, a live non-OECD register read direct from this runner, prints:

> `Dr. Tariq Al Gurg Chief Executive Officer at Dubai Cares and Vice-Chairman of its Board of Directors`

— present tense, with the post, occurring once — **and it dates him itself**:

> `HE Dr. Tariq Al Gurg was appointed as Chief Executive Officer of Dubai Cares in 2009 and as
> Vice-Chairman in July 2021.`

**Met on the register and dated on the name, which is the Mongolia shape at its best.** The page also
names `H.E. Dr. Abdulla Al Karam, Former Chairman of the Board of Directors and Director General of the
Knowledge and Human Development Authority (KHDA)` as a board member, and `Mr. Sami Ahmed Dhaen AlQamzi`
with his own dated appointments.

**#86 clause 1 as amended by #134 is satisfied from the register's own words**: the page prints
`He has enabled`, `he was appointed` and `His Highness`. **No gender is to be read off any name in either
direction, in either edition.**

---

## RULINGS — binding on every cell of this row

**1. NO CLAIM ABOUT WHAT EITHER DOCUMENT SAYS MAY REST ON A STRING SEARCH, AND NO CLAIM AT ALL MAY BE MADE
ABOUT THE ARABIC DOCUMENT'S CONTENTS.** This instrument cannot read the Arabic file; that incapacity is
the piece's subject and must never become its evidence. *The Sierra Leone row of this same edition
established today that a byte search of a PDF's inflated streams measures the instrument rather than the
document, and here the instrument sees the Arabic text not at all.* The English is readable only with its
409 kerned operands joined first — `F r ame w ork` — so any English phrase claim must state that it joined
them.

**AMENDED AT THE CLOSE OF THE COMMISSIONING RUN, AND THE AMENDMENT MAKES THE RULING NARROWER AND THE
PIECE'S OWN SENTENCE MORE EXACT.** Open question 3 below was answered by attempting the decode, and the
recon's section 9 records it: the Arabic file's six CFF subsets DO carry charsets, and the two Arabic ones
name every glyph in the Adobe Glyph List's positional vocabulary — `behmedialarabic`, `rehfinalarabic`,
`seeninitialarabic` — so the file says which glyph is which letter and in which of its four forms. What it
withholds is the **code-to-glyph** map: both Arabic Encoding tables are two bytes, format 0 with `nCodes`
of **zero**, and the PDF-level `/WinAnsiEncoding` cannot be the real map because the stream's codes include
`\002`, `\001` and `\177`. **A naive decode over all 614 `Tj` operands returned 328 runs of four or more
Arabic letters and not one word** — the control is in the recon. **So the piece may not say the file
carries no glyph map; it must say the file carries a glyph map and no code map**, and the reader-facing
consequence is unchanged, because a search box, a copy and a screen reader all read `/ToUnicode`, which
this file does not have. The prohibition on claiming the Arabic document's CONTENTS stands untouched.

**2. THE PIECE MAY NOT SAY WHY.** No sentence may attribute the Arabic export to haste, to budget, to
indifference, to a design decision or to anything else. The measurement is the measurement. *The register
offers no explanation and this desk has none; a piece that supplies a motive supplies the one thing it did
not read.*

**3. THE PIECE MAY NOT SAY THE TWO DOCUMENTS DIFFER IN CONTENT, OR THAT THEY AGREE.** One of the two
cannot be read, so the comparison is unavailable in both directions. **The claim is about what each
document IS, not about what either says.**

**4. `/Lang` IS ABSENT FROM BOTH AND ITS CONSEQUENCE WAS NOT TESTED.** It may be reported as absent and
nothing may be inferred from it.

**5. THE ADDRESS ASYMMETRY MUST BE REPORTED WITH THIS DESK'S OWN 404 IN IT.** The first probe guessed the
Arabic filename under the English directory and got 404; the real address was read off the Arabic page's
markup. *A sibling path inferred from a pattern is a guess, and the 404 it returns is a fact about the
guess.* The body should say so, because it is the evidence that an English-reading visitor has no route to
the Arabic file.

**6. THE SEVENTEEN-AND-EIGHTEEN IS A SECOND FINDING AND IT IS FENCED OUT OF THE SPINE.** The CEO's message
on the same page reads **`Seventeen years ago, His Highness Sheikh Mohammed Bin Rashid Al Maktoum … planted
the seed`** and, sixty-one words later **in the NEXT PARAGRAPH** (one `</p>` and one `<p>` between them, measured in the markup at cell 4 on 2026-12-14, correcting this ruling's own `same unbroken block`), **`For the past 18 years, Dubai Cares … has
been delivering programs`** — each occurring exactly once — while the page states its own beginning twice
as **`Since its inception in 2007`** and **`In September 2007, a leader, visionary and humanitarian
embarked on a mission`**. *Seventeen and eighteen, about one organisation, in one message, from one stated
inception.* **It may appear in the body as at most one short paragraph and it may NOT become the spine, the
title or the dek**, because `2026-12-13-education-above-all-five-figures-two-clocks` is Edition 09's row 4
and its spine is *five figures on two clocks with an undated summary*. **Two two-clock pieces in one
edition is the collision this run spent an hour repairing today, and the way to not repeat it is to refuse
the better-looking second finding at cell 1.**

**7. #28a / #28b, AND THE ARABIC EDITION'S OWN DIFFICULTY IS PART OF THE SUBJECT.** `Dubai Cares` is
«دبي العطاء» **on the organisation's own Arabic register, read today** — its Arabic front page opens
`دبي العطاء` — so that rendering is CONFIRMED and not provisional. `Tariq Al Gurg`, `Abdulla Al Karam` and
`Sami Ahmed Dhaen AlQamzi` are Arabic names in romanisation and route by **RESTORATION**, not phonetically;
the Arabic page is the place to look for each before any provisional form is used. `KHDA` keeps its Latin
tag and is expanded only if a register expands it (#101).

**8. NO CHARACTER COUNT MAY BE PRINTED IN THE BODY AS THE PAGE'S OWN.** A served-character count is a
property of the reader as well as of the document; the ratios in the recon are for the annotation, with
their ruler named.

**9. EVERY FIGURE IN THIS PIECE IS ABOUT THE READING AND NOT ABOUT EDUCATION, AND THE BODY SHOULD SAY SO
ONCE.** Byte lengths, stream counts, font subtypes, timestamps. *The #114 bill for this row will be large
and its yield near zero, which is what an annotation looks like when the subject is a document's
construction — the Sierra Leone row returned 0 of 54 today.* **The piece must not pad itself with an
education figure it did not read.**

---

## RAILS — priced at cell 1 against disk read after this morning's flip

**The 2026-11-29 binding applies: every target must be `approved: true` in BOTH editions on the day.**
Re-count at cell 8; a rail cap is a property of the board on the day.

| target | theme | room today | wanted by a held row |
|---|---|---|---|
| `2026-12-08-china-ai-literacy-framework-two-warnings` | a framework read first-party | re-count | — |
| `2026-11-26-uae-pisa-2025-all-three-lists` | UAE | re-count | — |
| `2026-12-05-china-seven-penalties-one-clause-later` | a document's own construction | **0 — at the cap since this morning** | — |
| `2026-12-07-china-preschool-records-thirteen-grounds` | records and what they carry | re-count | — |

**`2026-12-05-china-seven-penalties-one-clause-later` was taken to the cap by the Jamaica flip this
morning and is UNAVAILABLE.** The fifth and sixth slots are left empty on purpose at cell 1, to be filled
from the board as it stands on the flip day rather than from this table.

---

## FLIP COSTS, NAMED NOW SO NO CELL DISCOVERS THEM

- **VOCABULARY: `United Arab Emirates` is already in `web/src/lib/i18n-geo.ts`** — this is not the
  publication's first UAE piece. **Zero owed**, checked at this cell, and `qa_geo_fields` reads SOURCE
  files so any vocabulary bill would fall due at cell 7 and not at the flag.
- **The #114 bill will be large.** Every figure in the recon is a byte length, a stream count or a
  timestamp. Measure it at cell 3 and pay it at cell 7, as this edition's rows 1 and 3 did.
- **The flag may not move before 2026-12-21**, the edition's window.

---

## WHAT IS STILL OPEN AND BELONGS TO CELL 2

1. **`/our-work/research/` and `/programs/` are read but not mined.** **CLOSED by section 10 of the recon,
   in the same run.** The sentence this question was asking for exists and is quoted there: the research
   page names `the Framework for Global Education Transformation` **once**, in running prose, as the thing a
   thought leadership piece was *developed under* — so cell 2 has its one sentence about what the framework
   is FOR, cited to that page and not to either PDF. Both pages were re-fetched at identical byte lengths
   before being read, which is the control. **Two things came back that cell 2 must obey rather than use:**
   the page's stated `61 developing countries and 143 partners` against its own filters' **65** and **82**,
   fenced out of the spine for ruling 6's reason, and the register's own `UNWRA` (twice, against zero
   `UNRWA`) and `Themetic` (six times), which under #101 and #28a are quoted as printed or not at all.
   *(This question also recorded the two pages at 11,122 and 5,852 served characters; the same documents
   measure 11,316 and 6,068 on the second extractor, so a character count in this piece must name its
   ruler.)*
2. **The Arabic `/about/` page was not read.** **CLOSED by the addendum to the recon, in the same run** —
   all three names restored off the register's own letters, `Al Gurg` = `القرق` and never the phonetic
   `الغرج`, which occurs zero times. Cell 2 writes the names as the addendum has them.
3. **Whether the CFF charsets in the Arabic file can be decoded at all.** **CLOSED, in the same run, by
   attempting it — see the amendment to ruling 1 and section 9 of the recon.** The charsets read; the
   encoding tables declare zero codes; a naive decode produced 328 runs of Arabic-shaped nonsense and is
   reported as a failure with its control shown. **Cell 2 owes no decode and may not attempt one in prose**:
   what it owes is the corrected sentence ruling 1 now prescribes.

**Cell 1 CLOSED. 1 of 8.**
