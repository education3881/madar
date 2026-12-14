# Dubai Cares — the framework published twice, read first-party

**2026-12-14 (Asia/Dubai), the content run. Edition 09, candidate G of the 12-12 slate, promoted from
SEVENTH by the second-path sweep of the same run
(`content-drafts/recon/2026-12-14-ed09-second-path-sweep-f-g-i.md`).**

**Every register below was fetched direct from this runner with a browser-shaped user agent, no archive in
the loop, into its own empty directory. Nothing here is read from a search summary.**

---

## 1. The four HTML registers

| register | http | bytes | served chars | ratio | PDFs linked |
|---|---|---|---|---|---|
| `https://www.dubaicares.ae/` | 200 | 45,178 | 2,395 | 5.30% | 1 |
| `https://www.dubaicares.ae/ar/` | 200 | 47,433 | 2,161 | 4.56% | **1, and it is a different file** |
| `https://www.dubaicares.ae/programs/` | 200 | 43,352 | 5,852 | 13.50% | 0 |
| `https://www.dubaicares.ae/our-work/research/` | 200 | 43,176 | 11,122 | 25.76% | 0 |

Served text is counted with `script`, `style` and `noscript` removed and whitespace collapsed. **A
character count is a property of the reader as well as of the document**, so no piece built on this read
may print one as the page's own.

---

## 2. The two editions of one framework

Both fetched whole.

| | English | Arabic |
|---|---|---|
| address | `files/6417/4616/3190/Dubai_Cares_Framework_2025_-_English.pdf` | `files/9017/4616/3394/Dubai_Cares_Framework_2025_-_Arabic.pdf` |
| http | 200 | 200 |
| bytes | **182,756** | **729,158** |
| `Last-Modified` | Fri, 02 May 2025 **05:19:50** GMT | Fri, 02 May 2025 **05:23:14** GMT |
| sha256 | `df6d6ba7c231caa6a6e72e2a51710dd545ed53ffe723f0544c8634fba4e41683` | `06c462bcc341aa92b4a3a2c1430ed2ae2be3a86007e86ade7cc19e38c3e05408` |
| header | `%PDF-1.6` | `%PDF-1.6` |
| pages | **2** | **2** |
| `/MediaBox` | `0.0 0.0 1434.33 1009.13` | `0.0 0.0 1434.33 1009.13` |
| images | 2 | 2 |
| inflatable streams | 46 | 44 |
| inflated bytes | **392,482** | **2,443,400** |
| `/Producer` | `Adobe PDF library 17.00` | `Adobe PDF library 17.00` |
| `/Creator` | `Adobe Illustrator 29.1 (Macintosh)` | `Adobe Illustrator 29.1 (Macintosh)` |
| `/Title` | `Framework Accordion Map_ENG (Final…` | `Framework Accordion Map_ARB (Final…` |
| `/CreationDate` | `D:20250501205903+04'00'` | `D:20250501205834+04'00'` |
| `/ModDate` | `D:20250502083822+04'00'` | `D:20250502083818+04'00'` |
| `/Lang` | **absent** | **absent** |

**Two files, the same page size, the same page count, the same producer, the same design application, made
twenty-nine seconds apart on one evening and saved four seconds apart the next morning — and the Arabic is
3.99 times the English's served bytes and 6.23 times its inflated bytes.** Both timestamps carry `+04'00'`,
so the documents date themselves in this operation's own calendar. **The Arabic was created FIRST, by
twenty-nine seconds.**

---

## 3. THE FINDING, AND IT IS NOT THE SIZE

The size is a symptom. What the two files differ in is **whether their text is text.**

| | English | Arabic |
|---|---|---|
| `/ToUnicode` entries | **1** | **0** |
| `/Differences` arrays | 0 | 0 |
| `/Encoding` values named | `Identity-H`, `WinAnsiEncoding` | `WinAnsiEncoding` only |
| font `/Subtype` values | `Type0`, `CIDFontType2`, `TrueType`, `Type1` | **`Type1` only** |
| `/FontFile2` (TrueType) | 2 | **0** |
| `/FontFile3` (CFF) | 3 | **6** |
| text-showing operations | 227 `Tj`, 182 `TJ` | 614 `Tj`, 25 `TJ` |
| text operand bytes | 11,007 | 29,073 |
| **what the operands decode to** | **100% printable ASCII** | **glyph codes** |

The English operands, joined in order, begin:

> `Dubai Cares F r ame w ork f or Global E du c ation T r ans f ormation Flexible, Adaptable & Scalable
> K-12 system HIGHER EDUCATION EMPLOYMENT TVET ENTREPRENEURSH…`

— the document's own title and its first headings, readable without any map.

The Arabic operands, in the same place, begin:

> `\002\001\177\f\033\032\005  \201\025\215\f\217\033  \220\023\007\235\005  \240\013\017 …`

— **glyph indices into six embedded CFF subsets, with no `/ToUnicode` CMap and no `/Differences` array
anywhere in the file.**

*(**CORRECTED LATER IN THE SAME RUN, BY ATTEMPTING THE DECODE RATHER THAN BY REASONING ABOUT IT.** This
sentence read *There is nothing in those 729,158 bytes that says which glyph is which letter*, and it is
wrong in one direction and right in the other. The file DOES say which glyph is which letter: all six
`/FontFile3` subsets carry a CFF charset, and the two Arabic ones name their glyphs in the Adobe Glyph
List's **positional** Arabic vocabulary — `XQHASD+GESSUniqueBold-Bold`, 96 glyphs, opening
`space parenleft parenright colon behmedialarabic nooninitialarabic zahmedialarabic meemarabic
rehfinalarabic seeninitialarabic`, and `XQHASD+GESSUniqueLight-Light`, 127 glyphs, opening
`space quotedbl period slash colon seeninitialarabic ainfinalarabic sadarabic beharabic wawarabic`. What
the file does NOT say is which **code** selects which glyph: both Arabic subsets declare a custom CFF
Encoding, and both encoding tables are **two bytes long and declare ZERO codes** — `00 00` at offsets
1,714 and 2,266, after which the bytes are the CharStrings INDEX, whose counts of `0x0060` and `0x007f`
are exactly the 96 and 127 glyphs the charsets name, which is the control that the two bytes are the whole
table. The PDF-level `/Encoding` on these fonts is `/WinAnsiEncoding`, a Latin table that cannot be the
real mapping, because the codes in the content stream include `\002`, `\001` and `\177`. **So the chain
breaks at the code-to-glyph hop and not at the glyph-to-letter hop.** The practical reading is unchanged
and the sentence is now accurate.)*

**So the English edition of this framework is machine-readable text and the Arabic edition is not.** A
reader who searches the Arabic PDF for a word printed on its own page finds nothing; a reader who searches
the English one finds it. The same is true of copying, and of a screen reader.

*This is not a claim about what either document SAYS. It is a claim about what either document IS, and it
is measured in both directions: the English decodes and the Arabic does not, on the same instrument, on
two files made by one application half a minute apart.*

---

## 4. The fence any brief must carry

**NO CLAIM ABOUT A PHRASE BEING PRESENT OR ABSENT INSIDE THE ARABIC FILE MAY REST ON A STRING SEARCH.**
The Sierra Leone row of this same edition established four hours ago that a byte search of a PDF's
inflated streams measures the instrument rather than the document; here the instrument cannot see the
Arabic text **at all**, which is the same lesson at its limit. The Arabic's contents are unread by this
desk and must stay unread in any piece built on this recon. **The decode was ATTEMPTED later in the same
run and it does not lift this fence** — section 9 below records the attempt, its control and its failure,
and the Arabic's contents remain unread.

**And the English's readability is not a licence either.** Its 409 text operands are fragments split by
kerning — `F r ame w ork` — so any phrase claim about the English must join the operands first, exactly as
the sector-plan row required.

---

## 5. The address asymmetry, and the 404 that was this desk's own

**The two files sit under different directories and neither page links the other's**: the English front
page links the English PDF, the Arabic front page links the Arabic one.

This desk's first probe for the Arabic file **guessed** the Arabic filename under the English directory,
`files/6417/4616/3190/Dubai_Cares_Framework_2025_-_Arabic.pdf`, and got **404**. The real address was then
read off `https://www.dubaicares.ae/ar/`'s own markup. *A sibling path inferred from a pattern is a guess,
and the 404 it returns is a fact about the guess and not about the register.* **A brief must take the
address from the Arabic page and record that it cannot be derived from the English one** — which is itself
part of the finding, because it means an English-reading visitor has no route to the Arabic document.

---

## 6. What is NOT established and must not enter a brief as if it were

- **Why the Arabic was exported without a CMap.** Unknown. No sentence may attribute it to haste, to
  indifference, or to anything else; the measurement is the measurement.
- **Whether the two documents carry the same content.** Unknown and unknowable from this read, because one
  of the two cannot be read.
- **Whether `/Lang`'s absence has any consequence a reader meets.** Measured as absent in both; its effect
  was not tested and must not be asserted.
- **Any figure from inside either document.** None is used here and none should be, until a cell decodes
  the Arabic or restricts itself to the English with the operand-joining fence applied.

---

## 7. Why it is commissionable

Four registers read and two documents read whole, which clears the plan's two-register bar twice over. The
Editor's standing condition — a named human with a post, present tense, on a live non-OECD register read
direct — is **NOT yet met** and is the one thing a commissioning run owes before cell 1 closes: neither
front page names a person in its served text, and `/our-work/research/` was not searched for one. **A
sub-path under the register's own menu is the place to look, and it is a ten-minute job, not a wall.**

The subject is **GCC**, which the Editor's priority rule favours, and the question is this publication's
own: *one framework, two languages, and only one of them is text.* **AMENDED AT CELL 3, 2026-12-14:
the question survives and its last three words do not.** The Editor's cell decoded the Arabic file
through the three `/Differences` tables this recon's section 3 reported as absent, and it returns
Arabic. The question this piece actually asks is *only one of them can be SEARCHED* — the Arabic
names its glyphs by POSITION and ordinary Arabic spelling does not, so the outcome at the search box
is the one this recon guessed and the reason is not. *Sections 3 and 9 were repaired in the same
cell; this sentence was missed because it is phrased as a question rather than as a finding, and a
question containing a false predicate is still carrying it.*

---

## 8. ADDENDUM, same run — the Arabic `/about/` page, read, and it changes a name

**`https://www.dubaicares.ae/ar/about/` answers 200 at 72,747 bytes, 22,958 characters of served text, a
31.56% ratio.** The brief written an hour before this addendum recorded that this page had NOT been read
and named it as cell 2's first duty. It is read now, because **one of the three names it authorises is one
this desk would have got wrong.**

| English, from `/about/` | Arabic, from `/ar/about/` | post, as the Arabic prints it |
|---|---|---|
| `Dr. Tariq Al Gurg` | **`سعادة الدكتور طارق محمد القرق`** | `الرئيس التنفيذي ونائب رئيس مجلس الإدارة` |
| `H.E. Dr. Abdulla Al Karam` | **`سعادة الدكتور عبد الله محمد الكرم`** | `عضو مجلس الإدارة` |
| `Mr. Sami Ahmed Dhaen AlQamzi` | **`سعادة سامي أحمد ظاعن القمزي`** | `عضو مجلس الإدارة` |

**`Al Gurg` is `القرق`, and a phonetic route would have produced `الغرج`, which occurs ZERO times on the
register.** The Arabic form was counted: `القرق` appears beside `طارق` four times and `الغرج` not once.
*#28b's whole argument in one line — a name in romanisation is restored from the owner's own register and
never sounded out, and this is the first instance in this edition where the two routes give different
letters rather than different vowels.* All three are therefore **CONFIRMED and not PROVISIONAL**, and
`دبي العطاء` is confirmed too, occurring **45** times on the page.

**The Arabic page also dates the CEO identically**: `تم تعيين سعادة الدكتور طارق محمد القرق رئيساً
تنفيذياً لدبي العطاء في عام 2009، ونائب رئيس مجلس إدارة المؤسسة في يوليو 2021` — the same 2009 and the
same July 2021 the English prints. **Two editions of one page agreeing about one appointment is a control,
and it is the only thing on this register this desk has found the two editions agreeing about in full.**

**AND THE SEVENTEEN-AND-EIGHTEEN IS IN THE ARABIC TOO.** `وفي سبتمبر2007` — the register's own typography,
with no space before the year — then `وقبل سبعة عشر عاماً`, seventeen, and `ثمانية عشر` once more in the
same message. **So the pair the brief's ruling 6 fenced out of the spine is not an artefact of one
edition's prose: both editions of the page carry it.** *That makes it a better finding than it looked an
hour ago, and the fence stands anyway, because Edition 09's row 4 is already a two-clock piece — a finding
getting stronger is not an argument for giving it a spine that is taken.*

**What this addendum closes:** cell 2's first duty, and the brief's ruling 7, which asked for the Arabic
register before any Arabic name was written. **What it leaves open, unchanged:** `/our-work/research/` and
`/programs/` are read but not mined, and the Arabic CFF decode has not been attempted.

---

## 9. The decode, attempted — what the Arabic file says and what it withholds

**Added at the close of the commissioning run, after section 3's own sentence was found wrong by running
the thing it asserted could not be run.** The attempt is recorded in full because a cell that declines a
decode and a cell that tries one and fails owe a reader different sentences.

**The instrument.** A CFF parser written for this read: Name / Top DICT / String INDEX, Top DICT keys 15
(charset) and 16 (Encoding), charset formats 0, 1 and 2, and the Adobe standard-strings table for SIDs
below 391. It is not a font library; it parses exactly the two structures this question needs.

**What it found — the half that overturns section 3.** All six `/FontFile3` subsets carry a readable
charset, and the glyph names are the Adobe Glyph List's **positional** Arabic vocabulary:

| CFF subset | glyphs | charset opens |
|---|---:|---|
| `XQHASD+GESSUniqueLight-Light` | 127 | `space quotedbl period slash colon seeninitialarabic ainfinalarabic sadarabic beharabic wawarabic` |
| `XQHASD+GESSUniqueBold-Bold` | 96 | `space parenleft parenright colon behmedialarabic nooninitialarabic zahmedialarabic meemarabic rehfinalarabic seeninitialarabic` |
| `XQHASD+Nexa` | 46 | `A space ampersand comma hyphen period zero one two three` |
| `XQHASD+NexaRegular` | 21 | `space plus period slash zero one four five seven nine` |
| `XQHASD+NexaHeavy` | 6 | `space hyphen one two K` |
| `XQHASD+AdobeArabic-Regular` | 2 | one non-standard SID only |

So the file states, glyph by glyph, which letter each glyph is **and which of its four positional forms**.
Section 3's original sentence said otherwise and was wrong.

**What it found — the half that keeps the fence.** The mapping from the codes in the content stream to
those glyphs is **absent from the file**. Both Arabic subsets declare a custom CFF Encoding, and both
tables are two bytes long:

```
GESSUniqueBold-Bold   encOff 1714   bytes: 00 00 | 00 60 02 00 01 ...
GESSUniqueLight-Light encOff 2266   bytes: 00 00 | 00 7f 02 00 01 ...
```

`00` is format 0 and the second `00` is `nCodes` — **zero codes declared.** The control that those two
bytes are the whole table is the bytes after them: `00 60` and `00 7f` are a CharStrings INDEX count of
**96** and **127**, which is exactly the number of glyphs each charset names. The PDF-level `/Encoding`
entry on these fonts is `/WinAnsiEncoding`, a Latin table, and it cannot be the real mapping because the
codes the content stream actually uses include `\002`, `\001` and `\177`.

**The control, and it is the reason this section exists.** A naive decode was run anyway — code read as an
index into the charset, glyph name stripped of its positional suffix, mapped to a letter — over all **614**
`Tj` operands. **328 of the 614 return four or more Arabic letters and not one returns a word**, opening
`يطإ لل`, `عةلطإد`, `زخقخههقىلطحكأختهقىلظصزهقزخ`. *A decode that produces Arabic-shaped nonsense is the
only kind that can be mistaken for a decode that worked, and 54% of the runs producing letters is exactly
the yield a wrong map gives on a 127-glyph subset.* The attempt is therefore reported as a **failure with
its control shown**, per the brief's ruling 1.

**The sentence this leaves true, and it is sharper than the one it replaces.** The Arabic file names its
glyphs and withholds its codes; the break is at the **code-to-glyph** hop, not the glyph-to-letter hop.
For a reader nothing changes — a search box, a copy and a screen reader all read `/ToUnicode`, which this
file does not have — but the reason is now the one the bytes give.

*Ruling #163 in the direction that COSTS a claim and in the direction that pays, in one measurement: the
first instrument's silence about a glyph map was not evidence there was none, and the second instrument's
328 Arabic-looking runs were not evidence there was one.*

---

## 10. The two pages the brief left unmined, mined — and the sentence cell 2 may take from them

**Added at the close of the commissioning run, discharging the brief's open question 1.** Both pages were
re-fetched before being read: `/programs/` **200, 43,352 bytes** and `/our-work/research/` **200, 43,176
bytes**, byte-for-byte the same lengths cell 1 recorded, which is the control that the documents did not
move between the two readings.

*(And one number DID move, in a way worth a sentence: cell 1 recorded these pages at **5,852** and
**11,122** served characters and this reading makes them **6,068** and **11,316**. The byte lengths are
identical, so the documents are identical and the difference is **this desk's two extractors** — the second
collapses runs of horizontal whitespace but keeps the markup's stray `-->` fragments as separate lines.
**A served-character count is a property of a document AND of the ruler, and only the byte length is a
property of the document alone.** Any character count this piece prints must name which of the two rulers
produced it, exactly as the Sierra Leone row's `365 stored / 621 inflated` had to.)*

### What cell 2 may take: the framework named by a second page of its owner's own register

The research page names the framework once, in running prose, inside the description of a thought
leadership piece:

> `This work, developed under the Framework for Global Education Transformation and amplified through
> platforms like the RewirEd Summit and the Transforming Education Summit (TES), positions education as a
> dynamic, interconnected ecosystem rather than a linear system.`

**That is the one sentence in this register, outside the two PDFs themselves, that says what the framework
is FOR**, and it is cited to `/our-work/research/` and not to either PDF. `Framework for Global Education
Transformation` occurs **exactly once** on the page, counted. *A piece whose subject is a document's
machine-readability needs one sentence establishing that the document matters to its own owner, and this is
it — taken from a page the piece is not otherwise about.*

### What the two pages are, measured

Each page is a filtered index, and the filters are `<select>` elements whose options this desk counted
rather than eyeballed (first option of each is the label and is excluded):

| | `/programs/` | `/our-work/research/` |
|---|---:|---:|
| thematic options | **13** | **7** |
| country options | **65** | — |
| partner options | **82** | **27** |
| status options | **2** | — |
| named-item options | — | **26** |
| pagination reads | `1 2 3 4 5 6 7 ... 53 Next` | `1 2 3 4 5 Next` |

The two partner lists share **four** entries as exact strings — `Aga Khan Foundation`,
`Children in Crossfire`, `Norwegian Refugee Council`, `United Nation Children's Fund (UNICEF)` — for a
union of **105**.

### A THIRD finding, measured and FENCED OUT OF THE SPINE

The programs page states its own scale twice in one paragraph, each phrase occurring exactly once:

> `With a global footprint spanning 61 developing countries and a network of 143 partners`

**Its own country filter enumerates 65 options**, one of which is `Global` and one of which is
`United Arab Emirates`, and **its own partner filter enumerates 82**, with the research page's 27 bringing
the union to 105. **So the page's stated totals and the page's own enumerations are different numbers, in
both directions — the countries over-enumerate and the partners under-enumerate.**

**This is NOT a candidate for this piece's spine and must not enter the body**, for the reason the brief's
ruling 6 gives about the seventeen-and-eighteen: a piece whose finding is that one of two editions of a
document is machine-readable text cannot also carry a count dispute about a different page, and this row's
sibling in the same edition is already a two-clock piece. *It is recorded here because a measurement taken
and not written down is a measurement that has to be taken again* — and because the direction matters to
anybody who commissions it later: a filter is built from the rows a database holds today and a prose total
is written once, so the two disagreeing is the ordinary condition of such a page rather than an error, and
a piece built on it would owe the register a chance to mean something other than what the arithmetic says.

### Two typographic facts about this register, for whichever cell needs them

- **`UNWRA` occurs twice on the programs page and `UNRWA` occurs zero times** — the agency's own acronym
  with two letters transposed, in the partner filter and in the partner list. **Under #101 this piece may
  not expand it**, and under #28a it may not silently correct it either: if the acronym is quoted it is
  quoted as the register prints it, with the register's spelling shown to be the register's.
- **`Themetic` occurs six times on the research page and `Thematic` once** — the label above every research
  card, misspelled on all six, correct in the filter.
- The research page's first sentence ends `involved in education systems in.` — a sentence with its object
  missing. **Quoted only if quoted whole**, and no claim may rest on guessing what word belongs there.

**What this section closes:** the brief's open question 1. **What remains open for cell 2:** nothing in the
recon — cell 2 owes a draft.

