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
anywhere in the file.** There is nothing in those 729,158 bytes that says which glyph is which letter.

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
desk and must stay unread in any piece built on this recon, unless a later cell decodes the CFF charsets
and says so.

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
own: *one framework, two languages, and only one of them is text.*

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
