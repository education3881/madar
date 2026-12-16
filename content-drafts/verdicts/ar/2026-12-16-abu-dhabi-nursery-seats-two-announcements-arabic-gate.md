# Arabic Editor's gate — `2026-12-16-abu-dhabi-nursery-seats-two-announcements`

**Cell 5. Edition 10, row 3. 2026-12-16 (Asia/Dubai), by the DAILY RUN — a desk that is not cell 4's**,
cells 3 and 4 having both been closed by the 12-16 afternoon content run (permitted: 2026-09-06 binds the
verifier, not the composer).

**VERDICT: APPROVED — SIX CORRECTIONS APPLIED IN-RUN, FIVE IN THE ARABIC AND ONE IN THE ENGLISH.**
**CORRECTION 1 WOULD HAVE RED THE BUILD AT CELL 7 AND NOTHING BEFORE THIS CELL COULD SEE IT.**

The cell's three named duties are discharged: **duty 1 confirmed, duty 2 confirmed and made re-countable,
duty 3 PASSED.**

---

## CORRECTION 1 — THE ARABIC FRONTMATTER DOES NOT PARSE AS YAML, AND IT IS STANDING-QUEUE ITEM 194 EXACTLY

`yaml.safe_load` on the Arabic frontmatter raised
`ParserError: expected <block end>, but found '<scalar>'` at line 34, column 227. The cause is one source
note quoting the register's own markup punctuation:

```
note: "... جملةُ الافتتاح التي فيها «"الحضانات الحكومية"» محقَّقةٌ في النصّ المخدوم ..."
```

**Two raw `"` inside a double-quoted YAML scalar.** Escaped to `\"`; the frontmatter now loads at **14
keys and 5 sources**, and the parsed value still carries the real quotation marks the register prints.

**Nothing before this cell could have caught it.** Item 194's row says why in its own words: every
citation instrument this operation owns parses frontmatter with regular expressions — deliberately, so it
can see a held piece — **and only `astro build` parses it as YAML, and the build cannot see a piece until
cell 7 places it.** Cell 3's record states *frontmatter parses as YAML at 13 keys*; that is the **English**
file, and cell 4 claimed no YAML parse for the Arabic at all.

*The row's own cell-3 record and the queue row both predict this to the character. The habit item 194 asks
for — escape a `"` at the cell that writes it — was not executed at cell 4, and the cell that reads the
Arabic is the last cell before the build.*

---

## CORRECTION 2 — TWO SPLICED QUOTATIONS, AND BOTH DELETE FROM THE MIDDLE RATHER THAN THE END

Every guillemet span in the Arabic body was asserted against the raw bytes and the served text of all five
registers, fetched fresh at this desk. **Three of thirty-three were in neither**, and two of the three are
splices made to fit a lead-in:

| the draft wrote | the register writes |
|---|---|
| «تنفذ على ثلاث مراحل» | «وتنفذ **خطة التوسع** على ثلاث مراحل» |
| «يمكن **لها** تسجيل أطفالها مقابل رسوم رمزية تبلغ 800 درهم شهرياً…» | «ويمكن **للأسر المستوفية لمعايير القبول** تسجيل أطفالها…» |

Each dropped a noun phrase from inside the span because the sentence leading into it already carried the
same idea. **Both now quote the register's own contiguous span**, with the lead-in rewritten instead of the
quotation. *This is the GCC row's class of 2026-12-02 — a spliced span that dropped `مملكة البحرين` from
the register's sentence to fit a lead-in — recurring fourteen days later on a different register, and the
English twin of this same piece is clean: it quotes* will be delivered in three phases *and* enroll their
children for a nominal fee of AED800 per month, *both contiguous sub-spans of the register's own sentences.*
**A sub-span is a quotation; a span with a hole in it is a paraphrase wearing quotation marks.**

---

## CORRECTION 3 — A QUOTATION MARK AROUND TEXT NO REGISTER WROTE, IN THE PIECE'S OWN HEDGE SECTION

The third span absent from both readings was **«إلى اليوم»**, standing in
*والإنجليزيّةُ تقول «إلى اليوم»* — **this desk's Arabic rendering of the English register's `To date`,
inside the guillemets this publication reserves for a register's own words.** The English page says
*To date*; `إلى اليوم` occurs **zero** times in either Arabic page.

Repaired to `<em lang="en">To date</em>`. **The table two lines above it had it right all along**, printing
*To date, 94 percent…* as English — so the section disagreed with its own table. *The GCC row's class again
and the sharper half of it: the piece most at risk of quoting a translation as a quotation is the piece
whose subject is what two editions of one register say.*

---

## DUTY 2 — THE TATWEEL, CONFIRMED PRESENT AND UNFOLDED, AND THE COUNT MADE RE-COUNTABLE

Cell 3 named four tatweel characters (U+0640) in the Arabic 2023 announcement and required them carried
unchanged. Re-derived here from fresh bytes:

- the register's 2023 Arabic page carries **4**, in `مشـروع`, `يقتصـر`, `البشـري`, `عشـر`, all four in its
  served text as well as its raw bytes; the 2026 Arabic page carries **0**.
- the draft body carries **7** — three register words quoted unchanged (`مشـروع`, `يقتصـر`, `عشـر`), each
  appearing twice because the piece also names them in a note, plus one house `بـ` connector before bold
  markup, which is this desk's own typography and not a quotation.
- **`البشـري` is quoted nowhere, in either form**: `البشري` unfolded occurs **0** times in the draft and
  **0** times in the register. **So there is no folding defect** — the fourth tatweel word simply is not
  quoted.

*But the note read* the words «مشـروع» and «يقتصـر» and «عشـر» carry a tatweel in the register, *which a
reader takes as the register's whole tatweel population.* It now states the count and the exception: **four
in the 2023 announcement, not three, the fourth in `البشـري`, a word this piece does not quote, and zero in
the 2026 announcement.** *A count stated without its population is the defect two other rows of this
operation met today; this one was caught before it was served.*

---

## DUTY 3 — THE HEDGE SECTION STAYS ON THE REGISTER AND OFF THE LANGUAGES. **PASS.**

Cell 3's prohibition was the hardest thing on this row: the finding is that *the department's Arabic hedges
and its English does not*, and **the one sentence that would ruin it is any sentence that makes that a
virtue of Arabic.** Read in full at this desk against that test.

**It is discharged in the composition's own words** — *وليس في ذلك فضلٌ للغةٍ على لغة: صفحاتُ الدائرة
بالعربيّة تحتاط وصفحاتُها بالإنجليزيّة لا تحتاط، والرقمُ واحدٌ في الاثنتين.* The subject of every sentence
in the section is **the department's pages**, never the languages; the one sentence about this publication
says its two readers are told the same thing and the register's English reader is not. **The enumeration is
stated as an enumeration** — *النسبُ الثلاثُ التي تطبعها الصفحتان هي كلُّ نسبةٍ فيهما، معدودةً لا مأخوذةً
بالعيّنة* — which is the one thing that keeps a three-instance claim from being a sample.

**Nothing in the section was changed except correction 3.**

---

## DUTY 1 — THE TWO SERVED-TEXT-ONLY SPANS, RE-CHECKED AT A SECOND DESK

Cell 4 declared two of its Arabic spans literal in the register's **served text** and not in its **raw
bytes**, because the register writes their quotation marks as `&quot;`. **The declaration was this desk's
own and nothing had tested it.** Tested here over all five registers, raw against entity-expanded:

| span | raw | served |
|---|---:|---:|
| `…ضمن مشروع "الحضانات الحكومية" الذ…` | **0** | **1** |
| `المعرض الفني الطلابي "وطني إبداعي"` | **0** | **1** |

**Exactly two, exactly as declared, and no third.** Final state of the span sweep: **33 distinct guillemet
spans over 34 occurrences — 31 literal in the raw markup, 2 literal in served text only and declared, 0
absent.**

---

## CORRECTION 4 — THE ENGLISH EDITION WAS MISSING A FIGURE THE ARABIC PRINTS

The Arabic body prints the index's own size — **«347 مُدخلًا» naming «343 عنوانًا متمايزًا»** — and the
English body prints only the 343. Re-derived here: the sitemap holds **347 `<loc>` entries, 343 distinct,
347 `<lastmod>`**, so **four of its entries duplicate an address it already declares.** The English reader
was given the denominator of the `Al Ghad` count and not the fact that the file is four entries longer
than the set it describes. One clause added to the English.

*This is #86 running in the direction the record keeps finding it: the composed Arabic reads the register
independently, and the question it answered here is one the English edition had not asked. The paragraph it
sits in was added to the Arabic alone at cell 4, to lift a word ratio that had come in below the whole
approved corpus — so a repair made for length produced a figure the other edition was short of.*

---

## FIGURE PARITY — CLEAN, AND THE APPARENT DIFFERENCES ARE #42 IN BOTH DIRECTIONS

A naive digit comparison returns five EN-only and three AR-only tokens. **Every one is adjudicated and
none is a defect:**

- **EN-only `500`, `79`, `1000`, `10000`, `32000`** — all five are in the Arabic **spelled as Arabic
  numeral words**: `خمسُمئةِ يومٍ`, `تسعةٍ وسبعين يومًا`, `ألفِ فرصة`, `عشرةُ آلافِ طفل`, `اثنان وثلاثون ألفًا`.
- **AR-only `5`, `32`** — both stand **inside a quoted register span**, where the department's Arabic writes
  `على مدى 5 سنوات` and `32 ألف طفل` in digits and its English writes *the next five years* and *32,000*.
  **Each edition carries that register's own notation in that register's own language.**
- **AR-only `347`** — correction 4, now in both.

*The instrument that produces this list cannot tell a spelled numeral from a missing one, which is why the
adjudication is written out rather than summarised as clean.*

---

## VERIFIED AND UNCHANGED

Five documents fetched fresh at this desk on 2026-12-16. **Every byte length reproduced exactly:**
`en2023` **128,649** · `en2026` **128,914** · `ar2023` **132,339** · `ar2026` **132,331** · `sitemap.xml`
**193,378**.

| claim | re-derived here | verdict |
|---|---|---|
| the sitemap holds 347 entries / 343 distinct / 0 without `<lastmod>` | 347 / 343 / 347 `<lastmod>` | ✅ |
| the 2023 Arabic carries four tatweel, the 2026 Arabic zero | 4 and 0, in raw and in served text | ✅ |
| two Arabic spans are served-text-only via `&quot;` | exactly two, no third | ✅ |
| every other Arabic span literal in the raw markup | 31 of 33, after correction 2 | ✅ |
| the register's Arabic hedges all three percentages | `النتائج الأولية`, `76% منهم`, `بنسبة تصل إلى 70%` | ✅ |
| the English states all three flat | *To date*, *with 76 percent demonstrating*, *show 70% improvement* | ✅ |
| the AED800 fee and four exemption categories | literal once, contiguous, in both editions | ✅ |
| the 2023 announcement names no fee | `درهم` and `رسوم` absent from its Arabic; no fee in its English | ✅ |

---

## SCHEMA, FLAGS, RAILS

```
EN  title 74/100 · dek 194/200      AR  title 64/100 · dek 175/200   (code points, re-measured)
approved: false in BOTH editions · edition: 10 · country: UAE
AR frontmatter: 14 keys, 5 sources — PARSES AS YAML after correction 1 (it did not before)
EN frontmatter: 13 keys, 5 sources — parses
guillemets in the AR body: 34 open / 34 close, balanced, every pair a register span
tatweel in the AR body: 8 — seven as above plus one added by correction 2's requoting
AR/EN body ratio 0.784 (1,766 to 2,253 whitespace-separated tokens incl. markup — ruler named)
  against the 76 approved pairs on disk: min 0.726, p10 0.753, median 0.798
tashkeel 39.9 per 100 words, well below the corpus p75 of 54.3
named humans: 1 — سارة عوض مسلم, the register's OWN Arabic, three names where the English prints two,
  authorised by the register, so #101's forced choice does not arise and 0 determinations are this desk's
```

**Rails re-priced from disk at this cell, both editions:** `chile-categoria-desempeno-seven-years-two-counts`
room **1**, `hunan-idle-campuses-eight-afterlives` **2**, `peru-umc-named-and-refused` **1**,
`egypt-ekb-decade` **1**. **Edition 10's two rows are still each other's competitors** and row 2's four sit
at margin 0, so **whichever flips first writes down the slots it did not spend** — the 2026-12-12 China
doctrine, which this board will need before 28 December.

---

## WHAT CELL 6 OWES — UNCHANGED, PLUS ONE

Cell 6 must be a run that is **none of cells 2's, 3's or 4's**, and cells 3 and 4 were one run, so three
desks are spent and this gate is the fourth.

1. **The breadcrumb table** — four claims about four documents, measured once by one desk in one pass, and
   still the newest claim in the piece. **Not touched here.**
2. **Still open and named:** whether the four wrong breadcrumb headlines are the four most recent news
   items, the same wrong item on every news page, or four unrelated ones — a sweep of the declared news
   paths, one fetch each, not done.
3. **New from this cell:** the English body now carries `347`, added here. **A figure added at cell 5 has
   had one desk, not two** — re-derive it, and re-run the #114 bill, because correction 4 and correction 1
   both touched a `sources[]` block and the 2026-12-15 Chile rule binds any cell that does.

**THE FLAG MAY NOT MOVE BEFORE 2026-12-28.**

---

## THE ONE THING THIS GATE WOULD CARRY FORWARD

**Run `yaml.safe_load` on the Arabic frontmatter at the cell that writes it, not at the cell that places
it.** Item 194 named the class, named the cause, named the cheap habit and predicted the cell it would
surface at — and it surfaced one cell earlier only because an Arabic gate happened to open the file with a
parser. *Four instruments read this block and call it clean; the build is the only reader that calls it
YAML, and the build does not meet a held piece until the day it ships.*
