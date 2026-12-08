# Verification verdict — `2026-12-08-china-rural-admissions-three-proofs-four-fakes`

**Cell 6. Verifier, 2026-12-08 (Asia/Dubai), EVENING content run.** The 2026-09-06 rule is met: cells 1
to 5 and cell 7 were run by the morning content run and this is a different run. **Second of two cell 6s
in this run, and the second of two rows whose cells 1 to 5 were one desk** — so this is the only
independent reading this piece will get, and its recon said so in advance: *these are first readings, so no
digest here reproduces anything yet.*

## RESULT: FAIL WITH ITEMS — five corrections, all applied in-run in both editions. RE-VERIFIED.

**Not one of the five is a figure.** Every load-bearing number in this piece survived the trace unchanged.

---

## 0. The second channel

All three registers re-fetched from this runner over fresh connections, a different desk, hours after the
drafter's read:

| document | http | bytes | sha256 reproduces? |
|---|---|---|---|
| the three-ministry notice, 教学〔2026〕3号 | 200 | 23,394 | **YES**, `c08d998b…1a3fdbd6` |
| the question-and-answer item | 200 | 23,580 | **YES**, `2cfabd0b…2c64d6d0` |
| the ministry's news release | 200 | 17,591 | **YES**, `4ce083bd…5d0cc1b4` |

**All three reproduce to the digit, so the recon's three first readings are now handles.**

**The whole token table was re-derived by TWO routes** — over the raw served markup and over extracted text
— on the independently fetched bytes. **Twenty-three tokens across three documents, and every count
reproduces exactly by both routes:**

| token | notice | Q&A | release |
|---|---|---|---|
| 空挂学籍 / 非正常学籍迁移 / 违规落户 / 提供虚假学籍证明材料 | 1 each | 1 each | **0 each** |
| 农村身份 | **0** | **2** | 0 |
| 县中 | **0** | **8** | 0 |
| 三统一 | **0** | 1 | 0 |
| 三年早知道 | 0 | 2 | 0 |
| 高一 | **0** | **1** | **0** |
| 复读 | 0 | 2 | 0 |
| 160 / 390 | 0 / 0 | 1 / 1 | 0 / 0 |
| 学籍 / 户籍 / 实际就读 | 6 / 4 / 3 | 5 / 5 / 2 | 2 / 3 / 2 |
| 不得 | 4 | 1 | 1 |
| 原则上 | **2** | 2 | 1 |
| 30个不得 / 八项基本要求 | 1 / 1 | 1 / 1 | **0 / 0** |

**27 quoted spans checked against the re-fetched bytes. All 27 reproduce verbatim — zero absent.**

---

## 1. CORRECTION 1 — a sentence that contradicts the sentence before it, and the true difference is SEVEN CHARACTERS

Both bodies said, correctly: *The notice names no province there; the question-and-answer item and the news
release **both** write 各省（区、市）, the province's own line.* And then, in the next sentence: *The three
documents carry one sentence at **three widths**.* (Arabic: *بثلاثةِ عروض*.)

**Two groups and three widths cannot both be right, and the first is the one that is.** Read out of the
re-fetched bytes:

```
notice  : …“双一流”建设高校录取分数原则上不低于特殊类型招生控制分数线。
release : …“双一流”建设高校录取分数原则上不低于各省（区、市）特殊类型招生控制分数线。
Q&A     : 同时，要求“双一流”建设高校录取分数原则上不低于各省（区、市）特殊类型招生控制分数线，促进学生更好完成学业。
```

**The release's sentence is the notice's sentence with `各省（区、市）` inserted and NOTHING else changed** —
asserted by construction rather than by eye: inserting those **seven characters** into the notice's string
yields the release's string exactly. The Q&A carries the same seven-character qualifier, splitting the
clause in two and adding a purpose clause.

So on the operative question — **whose** control line the floor is measured against — there are **two**
readings and not three: the binding document's unqualified one, and the two documents about it. Repaired in
both editions with the seven characters named and the construction stated. *A sentence that over-counts the
differences between its registers reads as diligence and is the opposite: it hides which difference
matters.*

## 2. CORRECTION 2 — two figures given their scope and not their author (axis 3)

Both bodies said: *The counts are in neither the notice nor the release. The question-and-answer item gives
them: **160** national-level and **390** provincial-level rural-revitalisation key assistance counties, and
its own sentence scopes both figures to the **central and western regions**.*

The scope is exactly right and was re-verified — 在中西部 governs both numbers in one sentence. **What the
sentence omits is whose numbers they are, and the register states it in the same breath:**

> “十五五”时期进入常态化帮扶新阶段，党中央、国务院出台了统筹建立常态化防止返贫致贫机制的文件，在中西部确定了160个国家乡村振兴重点帮扶县和390个省级乡村振兴重点帮扶县，把常态化帮扶纳入乡村振兴战略统筹实施。

**The counties were determined under a Party Centre and State Council document on establishing a normalised
mechanism for preventing relapse into poverty, in the 十五五 period — not by this notice and not by the
ministry.** Axis 3: *has the system of record adopted the number, or is it a later reading by another
author? Attribute to author.* The Q&A is reporting another instrument's determination, and the piece's own
non-negotiable is that a figure is cited as read. Repaired in both editions by naming the determining
document in the sentence that uses the figures.

## 3. CORRECTION 3 — the two items are adjacent, and both editions said otherwise in two different ways

The English read *in one document, **two items apart***; the Arabic read *بينهما بندٌ واحد*, with one item
between them. **Both are false and they are the same claim restated: items 4 and 5 are CONSECUTIVE, and they
sit under one shared heading** — 二、严格报考资格，健全审核机制, *tighten eligibility, strengthen the
verification mechanism*. Nothing stands between them.

Repaired in both editions, and **the repair strengthens the observation it was carrying**: the closed list
and the open list are not merely in one document, they are in consecutive items under one heading about
eligibility. *A claim about a document's structure is a measurement, and this one was made from an idea of
the structure rather than from it.*

## 4. CORRECTION 4 — a hedge in the source's own grammar, rendered nowhere

The notice's item 4 opens: 报考乡村振兴专项的学生原则上应同时具备以下**基本**条件 — the **basic** conditions.
Both editions render 原则上 (*in principle* / *من حيثُ المبدأ*) and both carry 具体报考条件由有关省（区、市）
研究确定 (*provinces fix the specific conditions themselves*), so the reader already had two of the three
fences. **基本 is the third and it was dropped.** The house rule is to prefer the source's own grammar over
a firmer paraphrase, and 基本条件 is the source's own grammar about exactly the question the piece is asking.
Repaired in both editions.

## 5. CORRECTION 5 — the same orthographic defect in an Arabic `hero.alt`, in a second piece, one hour later

**أخرَ for آخرَ** — hamza-plus-alif where the word takes a madda — in the AR `hero.alt`, the identical
defect this run corrected in row 7's AR `hero.alt` an hour earlier. **Two instances in one run makes it a
class and not a slip, and its cause is structural:** an `alt` is the only served Arabic in this pipeline
that no editorial cell reads. The Arabic Editor's gate reads the body; cells 3, 5 and 6 test prose against
registers; **nothing points at a frontmatter field.** Repaired.

## 6. The asset prose and the og card — row I, and both are EXACT

Measured off the SVG on disk:

| the prose says | the coordinates say |
|---|---|
| three rules at equal intervals of seventy pixels | y = 150, 220, 290 — intervals of **70** |
| all from one common left margin, all three the same length | x = 160 → 700, **540** each |
| all three stop at a single upright that crosses them **at** their right ends | upright at **x = 700**, which is where all three end |
| head level with the topmost, foot level with the lowest, spans them and extends past neither | y = 150 → 290 **exactly** |
| four short orange marks, each exactly the same length, at one unchanging pitch | 160–250, 310–400, 460–550, 610–700: length **90** each, pitch **150** each |
| the first begins at the same left margin | x = **160** |
| the fourth ends directly below the upright | x = **700** |
| one further ink rule continues past the fourth mark by exactly one pitch — the room a fifth mark would occupy | 700 → **850**, which is **150**, one pitch, and a fifth mark would run 760 → 850 |
| there is no fifth mark in it | **none** |
| ends in open page, well short of the right edge | 850 of 1200 |
| nothing else orange; nothing labelled; no numerals | four `#D94F2A`, zero `<text>` |

**Every quantitative statement in all three pieces of asset prose is exact, and the room claim is exact to
the pixel.** Nothing was changed except correction 5. *Row 7's `desc` said the upright crossed its rules
*near* their right ends and was repaired; this one says *at*, and is right.*

**THE OG CARD WAS DECODED TO PIXELS AND IT PROVES THE DRAWING'S CENTRAL CLAIM.** 1200 × 600, bit depth 4,
colour type 3, **eight palette entries**, five chunks, **every CRC correct**, 730 bytes, accent
`(217, 79, 42)` exact in the palette. **720 saturated accent pixels, in four column runs of exactly ninety
— (160, 249), (310, 399), (460, 549), (610, 699) — at pitch 150, occupying exactly two rows, 409 and 410.**

So the raster carries **four** marks, of one length, at one pitch, and **the highest accent column anywhere
on the card is 699** — which means the 90 pixels a fifth mark would occupy, 760 to 849, carry **zero**
accent pixels while the ink baseline runs through them to 850. *The piece's title says four ways and the
card's own pixels say four and not five.* The morning run's rate of **2.00 saturated rows per pixel of
orange length** reproduces here at a different stroke weight — 720 over 360, at width 3.2, against row 7's
1,080 over 540 at width 2.4 — which is the rate confirmed on a third card rather than carried from two.

## 7. The eight axes and the nine rows

- **Axis 1, administration / coverage** — every count declared as taken over the whole extracted served text
  of a named document; all re-taken that way and cross-checked against raw markup.
- **Axis 3, vintage** — correction 2. And the three publication dates re-read on the registers: signature
  **2026年10月27日**, 生成日期 **2026-10-30**, 发布日期 **2026-11-10**, with the address token **20261109**
  occurring **zero** times in the served text and reported as a token.
- **Axis 4, scope** — corrections 1, 3 and 4. And the 160/390 regional scope, confirmed in the register's
  own sentence.
- **Axis 6, position** — the transition is re-read in the notice's own words: 2027—2029年，现行专项计划继续
  执行 … 2030年高校招生起, and 2027年5月前向社会公布. All three documents carry 2027年5月 once.
- **Axis 7, condition** — *not less than 3 years* carries its condition in the sentence: 至高考当年, by the
  year of the examination. Confirmed.
- **Row A, register** — the piece attributes each width of the score-floor sentence to its own document
  rather than merging them, which is right, and correction 1 makes the attribution match the strings.
- **Row B, quotation** — 27 of 27 verbatim.
- **Row C, clock** — the forward dates (2027, 2029, 2030, May 2027) re-read against the calendar: all are
  future on 2026-12-08, and the piece states them as requirements rather than as events. **Its closing
  sentence is the one claim that is a derivation and not a quotation** — *a child entering a county high
  school in 2027 is the first for whom the three years can run* — and it is sound: Grade 10 in 2027 plus
  three years reaches the 2030 examination, which is the Q&A's own 三年早知道 statement.
- **Row D, description-date** — 责任编辑 尹瑜瑜 on all three pages, confirmed, reported as the pages state
  him, no view attributed.
- **Row F, re-read scope** — everything the piece takes from all three registers was re-settled, which is
  how corrections 1 and 4 were found: both sit in material nobody was disputing.
- **Row I, asset prose** — section 6. Exact, except correction 5.

## 8. The recon's six prohibitions, checked one by one (#19 — the guardrail must be in the sentence)

1. **No sentence about higher education outcomes.** CARRIED. The piece asserts no graduate number, no
   placement, no judgment of whether the plan works.
2. **No claim that the four frauds are a closed set.** CARRIED, in the prose: *the sentence ends in 等, a
   residue clause, so four is a count of what the notice names and not a closed set.*
3. **No claim about why the label was dropped beyond the Q&A's own words.** CARRIED, and the three reasons
   were re-read against answer 5 — 一是强调县中就读, 二是强调应届身份, 三是防范投机报考 — and the piece's
   three match them one for one, with *and infers no fourth* stated in the body.
4. **The 160 and 390 carry their regional scope in the sentence that uses them.** CARRIED; correction 2
   adds their author.
5. **No posture on the household-registration system, rural policy or the political system.** CARRIED.
6. **The thirty must-nots and the eight basic requirements may be named and not counted.** CARRIED, and the
   body says so in terms: *this publication reports that they are invoked and makes no claim whatever about
   what is in them.*

## 9. ADDITION — the carried-forward question is answered, in the negative, and the answer has a shape

The morning run's close asked this run: *if any register enumerates the thirty must-nots, that is a finding,
not a correction.* **None of the three does.** The sentence is the same in the notice and the Q&A and is
absent from the release:

> 各地和有关高校要严格执行国家招生政策规定，严格遵守高校招生“30个不得”“八项基本要求”等**工作纪律**。 *(notice)*
> 各地和有关高校要严格执行国家招生政策规定，严格遵守高校招生“30个不得”“八项基本要求”等**纪律要求**。 *(Q&A)*

**The two sentences are identical character for character except their last four, which are the same two
morphemes in the other order** — 工作纪律, work disciplines, against 纪律要求, discipline requirements.
**And the clause ends in 等 in both**, so the list of disciplines is open too: the piece's *four is a count
of what the notice names* holds one level up, on the lists themselves.

**And there is no fourth door to open from here.** The 相关阅读 block of each of the three pages points only
at the other two — a closed set of three cross-references, enumerated — so nothing in this document set
leads to the instrument that would carry the thirty. *Recorded as the state of the sweep, not as a claim
that no such document exists.*

---

## VERDICT

**FAIL WITH ITEMS → corrections 1 to 5 applied in both editions in this run → RE-VERIFIED PASS.**

The spine holds entirely. *The notice tests three proofs — household registration, student record, actual
attendance — at not less than three years, and names four ways of faking them in a clause that ends in 等;
and 农村身份 and 县中, the vocabulary of the change, occur zero times in the document that makes it while the
Q&A uses 县中 eight times.* Every element of that was re-derived here from independently fetched bytes by
two routes, and **none of the five corrections touches any of it.**

**Five findings and not one is a figure** — the seventh consecutive verdict of which that is true, and the
second in this run.

Cell 6 closed. The row stands at **7 of 8**, owing nothing but its flag.
