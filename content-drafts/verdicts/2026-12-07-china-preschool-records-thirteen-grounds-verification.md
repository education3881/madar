# Verifier's verdict — `2026-12-07-china-preschool-records-thirteen-grounds` · cell 6 · 2026-12-07

**PASS WITH FOUR CORRECTIONS, ALL APPLIED IN-RUN. The spine holds by a third route and in every
particular. What failed is the QUOTED SPAN, eighteen times, in a surface no earlier cell swept.**

Run by the **daily run** of 2026-12-07, which is a different RUN from the morning content run that closed
cells 1 to 5 — the 2026-09-06 rule met, and the only independence this piece was ever going to get, because
all five earlier cells were one desk in one run. The Arabic gate said so in writing and told this cell to
spend that independence on the spine. It was spent on the spine first and the spine held; the eighteen
defects were found by asking the same question of a surface the spine does not live in.

---

## 1. THE SPINE, BY A THIRD ROUTE — and the third route is the first that could have reported a surprise

Route 1 (the drafter) matched the literal marker set `（一）`…`（七）`. Route 2 (cell 3) split each article
on its own depth-0 full-width semicolons. **Route 3, run here, names no marker at all:** it computes a
bracket-DEPTH array over the whitespace-stripped served text and reports whatever depth-1 parenthetical
tokens exist, then filters to those whose content is a Chinese numeral. A fixed-set regex cannot report a
`（八）` it was not told to look for; a depth walk can.

| what | route 3 reading |
|---|---|
| `第N章` markers at depth 0 | **5** — 一, 二, 三, 四, 五 |
| `第N条` markers at depth 0 | **27**, ordinals 1…27, **distinct**, **strictly increasing**, **contiguous 1..N** |
| `第二十八条` occurrences | **0** |
| `第六章` occurrences | **0** |
| Article 23 — depth-1 parenthetical tokens | **6**, and **6 of 6 are Chinese numerals**, sequence 1…6 in order |
| Article 23 — `（七）` inside its own span | **absent** |
| Article 24 — depth-1 parenthetical tokens | **7**, and **7 of 7 are Chinese numerals**, sequence 1…7 in order |
| Article 24 — `（八）` inside its own span | **absent** |
| **sum** | **13** |

**Three routes now agree, item for item, and route 3 adds one thing the other two could not say: there is
no OTHER bracketed token inside either article.** Route 1 matched a set, so a non-numeral bracket in those
spans would have been invisible to it; the depth walk counted every bracket at that depth and found 6 of 6
and 7 of 7. The residue was read **off the last item** rather than asserted — `（六）违反本办法规定的其他行为。`
and `（七）违反本办法规定的其他行为。` — so both lists are confirmed open from the register's own text.

**Test 1, re-run at this desk:** all three URLs re-fetched over fresh connections, `200`, **zero
redirects**, and **all three byte counts AND all three sha256 digests reproduce to the digit** — 25,879 /
`540655f2…`, 19,363 / `3c5cb28a…`, 15,450 / `7cbb665b…`. The operand did not move between cell 5 and
cell 6.

---

## 2. THE RAW-BYTES SWEEP, RE-RUN OVER BOTH SERVED BODIES — and over the surface nobody had swept

The Arabic gate handed this cell the sweep and the counts it expected. The sweep was re-run over the
**served** text of both editions — markdown's single-newline-to-space collapse applied first, because the
operand is the bytes a reader gets — against the **raw served bytes** of the three registers.

| | distinct CJK runs | present in a register's raw bytes | absent |
|---|---|---|---|
| EN body | 36 | 35 | **1 — `有效期`** |
| AR body | 38 | 37 | **1 — `有效期`** |
| **EN annotation** | 94 | 84 | **10** |
| **AR annotation** | 92 | 82 | **10** |

**Both bodies are clean and the single absence in each is the body's own assertion that the Measures state
no expiry.** The count differs from the gate's 32 and 33 and the shape does not: this cell's extractor is
not that cell's, and the thing both agree on is *one absence and it is the asserted one*.

**THE TWENTY ABSENCES ARE IN THE ANNOTATION, WHICH IS SERVED AND WHICH NO EARLIER CELL SWEPT.** Cells 2, 3
and 5 each ran this sweep and each ran it over the BODY. The annotation renders on every article page in
both editions; `qa_annotation_figures` exists because *a figure printed only in an annotation is a
published figure*, and the same is true of a SPAN. *The rule the brief made binding — every Chinese span
goes against the raw served bytes — was executed three times against two-thirds of its own population.*

### The three classes, with every repair DERIVED from the register's bytes and not typed

The instrument that found them does not guess: for each absent span it walks back to the longest prefix
that IS present, prints what the register has at the divergence point, and then re-tests the span with the
register's own character inserted. **That is the only control that has ever caught this family** (the
Arabic gate's own fourth-instance lesson: derive the needle from the artefact).

**(a) FIVE CHAPTER NAMES — the register separates the number from the name with U+3000.** The annotations
published `第一章总则`, `第二章学籍建立`, `第三章学籍变动`, `第四章保障措施`, `第五章附则`. The register prints
`第一章　总则` — an IDEOGRAPHIC SPACE. Derived repair verified present in `r1` for all five. **Ten defective
spans across the two editions.** *The count of five chapters was right the whole time; what was wrong was
the quotation of each one. An extractor that strips whitespace to count markers produces a correct count
and a span the document does not contain — and the count is what every cell checked.*

**(b) THE 2018 OPINION — the register prints TWO issuing bodies and the annotation ran them together.** The
register prints `《中共中央 国务院关于学前教育深化改革规范发展的若干意见》`, with U+0020 between 中共中央 and
国务院. The annotations dropped it. This one is not only a byte: **中共中央 and 国务院 are two institutions and
the register's space is what separates them**, so the published form named a single issuer for a jointly
issued document. Derived repair verified present in `r2`. **Two defective spans.**

**(c) THREE PAGE TITLES CARRYING A NESTED TITLE MARK, AND THE CLASS IS NOT THE ONE IT FIRST LOOKED
LIKE.** The annotations published `《教育部关于印发《全国学前儿童学籍管理办法（试行）》的通知》` and two more of
the same shape. All three occur in the registers' bytes **bare** — the first two in all three registers,
the third in `r3` — and the wrapped form occurs in **none**. **Six defective spans**, and the penalties
row's cell 3 caught the same shape on 2026-12-05 and repaired it, so **it recurred on the next row.**

**The first reading of this was `an outer 《》 the register does not print`, and that reading is WRONG in a
way that would have damaged two other rows** — see the board sweep below. 《》 is the Chinese book-title
mark and a register uses it for a document's name as a matter of course: **measured over all nine Chinese
registers this runner read today, across three hosts, there are 140 simple title marks.** A 《》 around a
document title is therefore the registers' own convention and not a quotation claim. **What occurs ZERO
times in those 140 is a NESTED one** — `《… 《…》 …》` — which is not standard Chinese typography either,
the convention for a title inside a title being single angle brackets. **So the class is the NESTING, not
the guillemet**, and the repair direction follows from it: the outer mark comes off and the inner one
stays, leaving exactly the string the register prints, verified present in its bytes.

*A defect correctly found and incorrectly named is the more expensive kind, because the name is what the
next sweep is pointed at. The sweep that found these three would have condemned six more spans on two
other rows; the measurement of 140-against-0 is what separated them.*

**After the repairs, re-run: EN annotation 95 distinct spans with ONE absent, AR 93 with ONE absent, and in
both it is `有效期`.** Both bodies unchanged at one. **Eighteen for eighteen.**

---

## 3. THE QUESTION CELL 4 OPENED, ASKED OF BOTH EDITIONS

*Does any Chinese span cross a source line?* A span broken across two lines of markdown is served with a
space the register does not print, and a sweep run on the SOURCE file is blind to it by construction.

**Zero in both editions**, measured over the body with the collapse counted as a control: 31 single
newlines collapse in the English body and 91 in the Arabic, so the collapse is real and the answer is not
vacuous. **Nothing in the forty gates asks this.** It goes to the standing queue as a candidate, per the
Arabic gate's own instruction, and not into a verdict as a rule.

---

## 4. CORRECTION 1 — AN OPEN LIST THE BRIEF NAMED BY ARTICLE NUMBER WAS QUOTED TRUNCATED IN BOTH BODIES

**This is the heaviest of the four, because prohibition 6 says getting it wrong does not weaken the piece,
it inverts it.** The brief named *at least four* lists that end open and listed them: the record's content
(`及其他必要信息`), **Article 4's `等情况`**, and the two breach lists' `其他行为`.

Three of the four are marked open in both bodies. **Article 4's was not.** The register prints
`入园、转园、离园、毕业、升学等情况进行的记录、核实、处理`; both bodies quoted
`入园、转园、离园、毕业、升学` and stopped there, publishing a closed five-item list where the register
wrote an open one. The character `等` occurred **once** in the whole English file and it was in the
annotation, on a different list.

**Nothing could have caught it.** A truncated quotation is a PREFIX, so it is contiguous in the register's
bytes and the raw-bytes sweep reports it present — correctly. *The sweep asks whether the register contains
the span; it cannot ask whether the span contains the register's clause.* Repaired in both editions to
`入园、转园、离园、毕业、升学等情况`, glossed **and such circumstances** / **وما إلى ذلك من الحالات**, with
one sentence added in each edition saying it is the first of four lists in the instrument that end open.

## CORRECTION 2 — THE SAME CLASS IN THE ANNOTATION, AND THERE IT CARRIES A COUNT

Both annotations cited Article 10 for *the six kinds of change it lists there,
`转园、离园、毕业、升学、缓学留园及注销`*. The register prints
`学前儿童学籍变动包括转园、离园、毕业、升学、缓学留园及注销等。` — **包括 … 等**, includes … and so on. So the
quoted span was truncated again and, worse, a **count** was attached to it: *the six kinds of change* reads
as the complete set of six, which is prohibition 8 on a set whose membership the register does not close.

Repaired in both editions: the span is quoted with its `等`, and the sentence now says **six are named and
the list ends in 等, so the six is a count of what is named and not a closed set.**

## CORRECTION 3 — the eighteen spans of section 2, applied

## CORRECTION 4 — PROHIBITION 11 WAS PAID FOR BYTES AND NOT FOR CHARACTERS, AND THE CHARACTER IS THE LESS STABLE MEASURE

The brief's eleventh prohibition: **no byte count published without saying what it measures.** The Arabic
gate paid that bill in full and paid it well — each URL requested twice, with and without
`Accept-Encoding: gzip`, six responses, six matching sizes, no `Content-Encoding` header, the test named in
both annotations.

**Both annotations also publish three CHARACTER counts — 3,882, 2,182 and 926 — and neither says what
those measure.** This cell's own extractor, on the byte-identical bytes, the same day, returns **3,860,
2,177 and 921**: a spread of **22, 5 and 5**. The bytes reproduced to the digit at both desks and the
characters did not.

*This is #167 reaching a number for the second time in this edition. The penalties row wrote it in prose on
2026-12-05 — a byte count is a property of the fetch, a character count is a property of the extractor, and
only the quoted spans are a property of the document — and measured a 720-character spread between two
extractors at ONE desk. The prohibition that was then written into this row's brief names the byte count
alone, so the row paid the bill for the stable measure and published the unstable one bare.* **An
enumeration in a prohibition is an enumeration too, and it cannot catch a member it does not name
(#57 / #70).**

Repaired in both editions: each character figure is now cited as **this desk's measurement of its own
extraction**, with the second desk's three figures, the three differences, and the contrast against the
byte counts and digests that did reproduce.

---

## THE FLIP BILL, READ FROM THE REGISTERS AND NOT QUOTED FROM A SENTENCE

The Arabic gate wrote *the 12-07 cell-1 reading found zero rows for all three* and then wrote **read the
registers; do not quote this sentence.** Read:

| register | rows today | these three URLs |
|---|---|---|
| `agents/stats/claim-registers.json` | **450** | **absent, all three** |
| `agents/stats/citation-identity.json` | **323** | **absent, all three** |

So cell 7 pays **three rows into each**, landing at 453 and 326, and the sentence was true — *checked,
which is the only reason it may be relied on.*

**The annotation bill, measured against the SERVED bodies with the hand-off stripped** (the 2026-12-02
lesson), by importing `qa_annotation_figures` and replacing only its population:

| | quantities | distinct | owing provenance |
|---|---|---|---|
| before this cell's corrections | 30 | 13 | **22 in 9 distinct** |
| **after** | **42** | **18** | **30 in 12 distinct** |

**This cell's own correction 4 raised the bill by three distinct tokens** — 3,860, 2,177 and 921, the second
desk's figures — and that is the honest cost of saying what a figure measures. **ZERO of the twelve owing
tokens is a figure about education:** six are byte counts, six are character counts, and one is an HTTP
status. #114's yield on this piece is **0 of 12**.

## THE REST OF THE TRACE

- **Schema caps, measured not read:** EN `title 62/100 · dek 197/200`; AR `title 57/100 · dek 162/200`.
  Untouched by the four corrections, re-measured after them.
- **All nine twin frontmatter fields identical** in both editions, and the three rails identical.
- **Rails resolve and all three are SHIPPED in BOTH editions** — `2026-07-07-india-parakh-hpc`,
  `2026-05-26-bahrain-bqa-public-grades`, `2026-09-27-rwanda-teacher-certification`. The 2026-11-29 binding
  is met. The fourth rail the brief proposed stays dropped until
  `2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty` ships on 2026-12-11.
- **Flag state (#18):** `approved: false` in both editions, and the pair is not in `web/src/content/` at
  all, so it contributes no page, no sitemap entry, no feed item and no bytes.
- **Editorial futures (#117): ZERO unshielded.** The English body carries exactly two futurity tokens,
  *are to* and *shall*, and **both are glosses attached to the register's own clause** — Article 26's
  `省级教育行政部门根据本办法制订学籍管理实施细则` and Article 13's `应实现数据共享`. The Arabic carries no `سوف`
  and no free future. A future written with its register's clause beside it is the shielded class.
- **The 92 per cent does not migrate:** `92` occurs exactly twice in each body, the register's span and its
  gloss, with its own scope in the same sentence, attributed to the Q&A page and to nothing else.
- **Every clock re-read against the article that states it:** 2 months (Art 6), 10 working days *respectively*
  for each of the two kindergartens (Art 11), 半年 as six months for a sealed account (Art 22), the five-level
  model 中央、省、市、县、幼儿园 (Art 21). All four correct.
- **The thirteen glosses checked item by item against the register's own text.** Twelve are faithful. One
  is noted and NOT corrected because the body's own construction is defensible: Article 23(2)'s
  `问题学籍较多影响学前教育管理秩序的` is glossed *having so many problem records that it disturbs the
  management of preschool education*, where the register says 影响 (affects) and 秩序 (order). **Recorded
  here as the one place a firmer verb survived**, because `影响…秩序` to *disturbs* is a reading the clause
  supports and a fifth correction to a body already 96 words over its ceiling buys less than it costs.
- **The why-now holds on the calendar:** the instrument is signed 2025年12月22日 and Article 27 puts it in
  force `自印发之日起`, so *December 2026 is the month in which its first year closes* is true on 2026-12-07,
  and *in force for not quite a year* is true of every day of this month.

---

## THE CLASS WAS THEN SWEPT ACROSS THE WHOLE HELD BOARD, BEFORE ANY OF IT SHIPS — AND THE BOARD IS CLEAN

This cell's forward question is about a surface, so the cheap thing to do with it was to point it at every
other piece that could carry the same defect. **Five Edition 07 rows stand at 7 of 8 and ship on 12-08 to
12-12. Three of them carry CJK** — the penalties row (2,793 characters), the Hunan affordable-kindergartens
row (3,808) and the Hunan idle-campuses row (3,150); Hong Kong and the China PISA summary carry none. **No
SERVED piece in this corpus carries any CJK at all**, so the class is confined to held pieces and nothing a
reader is being served is wrong.

All ten of those three rows' Chinese registers were fetched at this desk — nine HTML pages and one `.docx`,
whose bytes a reader gets are the XML inside the zip, so that is what was searched — and every CJK span in
both surfaces of both editions of all three rows was swept against them. **53 absent spans. Zero defects.**

| row | absent | markup artefact | asserted absence | register's own convention | **defect** |
|---|---|---|---|---|---|
| `china-seven-penalties-one-clause-later` | **0** | — | — | — | **0** |
| `hunan-affordable-kindergartens-fourteen-then-eighty` | 32 | 24 | 6 | 2 | **0** |
| `hunan-idle-campuses-eight-afterlives` | 21 | 9 | 8 | 4 | **0** |

- **33 MARKUP ARTEFACTS, every one on `jyt.hunan.gov.cn`.** Each is present in that register's
  tag-stripped text and absent from its raw bytes, which is the shattering both Hunan rows' own verdicts
  recorded for this host. *An absence on a shattering host is not evidence of a wrong quotation, and the
  brief for row 6 said in writing that the `moe.gov.cn` host is the opposite case — which is why row 6's
  twenty absences could be read as findings and these thirty-three cannot.*
- **14 ASSERTED ABSENCES, and this sweep independently CONFIRMED every one.** The idle-campuses annotation
  states that no individual signs either register and that `厅长`, `主任`, `部长` and `书记` each return zero
  occurrences — confirmed, all four, both registers. The affordable-kindergartens annotation states that
  `优先用于农村学前教育`, `适龄农村儿童就近入园入学` and `农村学前教育` occur zero times, having been repaired at
  its own cell 6 — confirmed, all three. *A second desk re-ran seven zero-claims and got seven zeros.*
- **6 ARE THE REGISTERS' OWN TITLE-MARK CONVENTION** — three document titles in 《》, none nested, against
  a register that uses 《》 for a document name **54 times in prose on one page alone.** Correct as they
  stand, and the first reading of row 6's class (c) would have called all six defects.

**So the eighteen-span class is row 6's alone, the five rows due 12-08 to 12-12 carry nothing of it, and
the thing that kept three rows out of trouble is that the instrument was made to classify rather than to
accuse.** *A bite wider than the rule it targets manufactures the defect it was aimed at — the 2026-11-01
lesson, met here on the measurement side rather than on the injection side.*

## WHAT CELL 7 INHERITS

1. **Pay 30 provenance rows in 12 distinct tokens**, and three rows into each of the two archive registers,
   landing at 453 and 326. **Prove it on a flags-flipped scratch tree before the flag moves** — the
   measure-pay-prove order, which is the only one of the three this edition has run that has ever cost
   nothing at the gate.
2. **The still and the og card from one geometry**, and **assert the `desc` against the drawing** — three
   cell 8s in this edition found a false claim in asset prose, and the class is that no editorial cell is
   pointed at a `desc`.
3. **This row carries CJK and the font bundle has no CJK family**, measured by the penalties row at cell 2.
   It reds no gate. It is still a rendering fact nobody has looked at.
4. **The ceiling is 96 words behind.** 1,396 served English words against the brief's 1,300. The Editor took
   78 of it for two required corrections; this cell added 18 more for an open list the brief named by
   article number. Both overruns bought content the brief demanded, which is the Editor's own finding about
   that ceiling, now true twice.

## FORWARD QUESTION FROM THIS CELL

**The raw-bytes sweep was run three times by three cells over the BODY, and the annotation — which is
served, and which holds 94 of this piece's 130 distinct Chinese spans — had never been swept once. What
other instrument in this operation is pointed at a body and believed to be pointed at a piece?**
