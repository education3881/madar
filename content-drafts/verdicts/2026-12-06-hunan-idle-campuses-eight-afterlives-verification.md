# Verifier's verdict — `2026-12-06-hunan-idle-campuses-eight-afterlives`

**Cell 6. 2026-12-07 (Asia/Dubai), morning content run. VERDICT: PASS WITH ONE CORRECTION.**
*Eight things a closed school can become* · Edition 07, `edition: 7`.

Cells 1 to 5 were all run by one desk in one run on 2026-12-06, and the Arabic gate said so in writing:
**this cell is the only independence this piece will get.** It names the three claims it must be spent on,
in order. All three were attacked by instruments written at this desk, and **all three hold.** What failed
is not among them.

---

## 0. The registers, re-fetched independently

Both documents were fetched direct from this runner with no archive in the loop, by code written here.

| Register | Reading |
|---|---|
| The nine-department notice, 湘教发〔2026〕16号 | http **200**, **34,653 bytes**, sha256 `b60b358f5af1bdecb0ba77700b3591680787fb1609d8483b61cf44ea025fe465` |
| The clean-up announcement, 湘教发〔2025〕32号 | http **200**, **180,686 bytes**, sha256 `1effd8d9b472e44bd58f5a22cda746d61e8f85900befcb5a3f4dd01e1a40e80c` |

**The notice is byte-identical to all three prior readings** — the 2026-11-29 reachability recon, the
morning of 2026-12-06 and the evening of 2026-12-06 — so this is a **fourth reading at a fourth desk, over
eight days, of the same bytes and the same digest.** No claim in this piece rests on a document that has
moved.

---

## 1. THE EIGHT — confirmed by a third route, and by a fourth control the gate did not ask for

The gate asked for a third route because cell 3's first route returned `0 of 8`. Taken here by locating
every `（N）` clause marker in the rendered prose and then asking which of them fall **between the heading
`三、合理选择盘活利用方式` and the next top-level heading `四、`** — a positional test, not a count:

- Twelve clause markers exist in the document, `（一）` to `（十二）`. **`（十三）` occurs zero times**, so
  the series ends where the piece says it ends.
- `（一）精准清查`, `（二）明晰产权`, `（三）制定方案`, `（四）更新登记` sit **above** the heading.
- **Exactly eight — `（五）` to `（十二）` — sit inside the 三 section**, heading at prose offset 1798 and
  `四、` at 3394, and their titles are the eight the annotation quotes, character for character.

Education is `（五）优先用于教育事业`, the **first** of the eight. Demolition is `（十一）拆除安全隐患老校`,
the **seventh**. Both the dek and the title are safe. **The spine holds.**

## 2. THE NINE WELFARE USES — confirmed with bracket depth, and cell 3's error reproduced on purpose

The gate warned that a cell re-deriving this without respecting bracket depth would reproduce cell 3's
error and call it a confirmation. So the split was written depth-aware and **the depth-blind split was then
run beside it as a control**:

- Depth-aware: **nine** items, ending `乡村全民健身中心（站、点）`, the list closing in `等` and therefore
  open.
- Depth-blind: **ten** — *cell 3's exact error, reproduced deliberately so the instrument's own blindness
  is observable rather than inferred.*

The two uses the body calls "still about children" are `托育机构` and `留守儿童关爱中心`: **two of nine**,
counted. The first clause's inner list is **three** items — `发展乡村学前教育`, `校外教育`,
`教职员工周转宿舍` — also closing in `等`, with the aim clause `保障农村适龄儿童就近入园入学` present. **The
body's "its first member and not its whole" is exact.**

## 3. THE THREE MONEY CLAUSES, AND THAT NO AMOUNT EXISTS — confirmed, and proved more strongly than claimed

All three clauses occur **exactly once each in the prose and exactly once each in the raw bytes.**

The gate said verify against prose, not bytes, because cell 3's needle had found `100%` and `50%` in a
`<style>` block. Confirmed: the document holds **six `<style>` blocks**, `100%` occurs **once in the whole
file and it is inside one of them**, `50%` likewise, and **both are zero in the prose.**

Then the absence was proved **exhaustively rather than by needle**, which is the upgrade this cell makes.
Over the prose: `%` **0**, `百分` **0**, `元` **0**, `万` **0**, `亿` **0**, `人民币` **0**, `比例` **0**,
`占比` **0**, `千分` **0**. And every numeral run in the prose was listed **with its context, so none could
hide**: 31 distinct runs, and each one is a metadata date, a registration or index number, the document
number, a clause number, the footer's address, telephone, ICP licence, site code or office hours, the
article's own id — **or one of exactly two substantive durations, `利用3年左右的时间` and `有效期5年`.**

**Not one numeral in this notice is a sum of money, a count of schools, a count of children or a
proportion.** The body's "It gives no number for any of that" and "No amount appears anywhere" are not
hedges that survived a search; they are the complete reading of the document's numerals.

---

## 4. Everything else the body quotes, re-tested

Every distinct Chinese span in the **served body** (the hand-off stripped) was tested against both
registers' raw bytes and rendered prose: **49 distinct spans, 48 present.** The one reported absent is
`（62件）and（4件）` — **this instrument's own tokenizer joining two separate quotations across the English
word between them**; both halves are present individually and were checked separately. *A span an
instrument invents is not a span a register lacks.*

**Eight spans are in the rendered prose and not contiguous in the raw bytes** — five on the notice (the
urbanisation clause, `鉴定确认为D级危房`, `鉴定为C级危房或无利用价值`, `利用3年左右的时间`,
`综合改造开发利用`) and three on the clean-up (`2025年7月15日`, `62件规范性文件继续有效`,
`3件规范性文件宣布失效`). This is the drafter's declared six re-derived by a fourth instrument with a
different tokenizer; the one of the six not in my set, the commencement clause, is quoted in the annotation
and not in the body, which is why a body-scoped sweep cannot see it. **No disagreement.**

Twenty-three further quotations were tested one at a time and all twenty-three reproduce, including
`经省人民政府同意`, `物随生流、合理调配、集中使用`, `应用尽用`, the institution-code clause, the audit
clause and the Communist Youth League clause.

**The demolition clause was read in full and the body's sharpest sentence survives it.** `（十一）` reads:
a D-grade building, or one in a geological-disaster zone, a mining-subsidence area or inside a planning red
line, is demolished `依法按程序处置后`; one appraised C-grade or without use value, long unrepaired and
poorly built, is demolished `充分征求有关意见后，依法按程序处置后`. Both paths end identically. **"The
difference between the two grades is a consultation" is exactly right, and it is right because the two
clauses are otherwise word-for-word the same disposal.**

**The second register's four totals** — `62件规范性文件继续有效`, `3件规范性文件宣布失效`, the one
repealed `湘教发〔2023〕39号` under `予以废止`, and the annexes headed `（62件）` and `（4件）` — all present
in the prose. **And the body's account of its own shortfall reproduces to the digit:** `湘教发</span>`
occurs **11** times in the raw bytes, document numbers contiguous in the raw bytes number **exactly one**,
and a pattern over the extracted text finds **58, of which 56 are distinct**, against the register's own
62 + 4 = 66. *The shortfall is the pattern's and the body says so.*

Neither `湘教发〔2019〕49号` nor `湘教发〔2026〕16号` appears in the clean-up announcement. Confirmed.

**The nine departments** were re-derived from the signature block alone — the span between `有效期5年。`
and `2026年4月12日` — and it holds **nine names in the annotation's own order**, with **no tenth
department-like string in the block at all.**

---

## 5. CORRECTION 1 — the only one, and it is an enumeration beside a correct count

**The annotation says `九部门` occurs four times in the served text and names the four: *the heading, the
breadcrumb 公开>政策文件>行政规范性文件, the metadata line beside the document number, and a fourth
repetition of the title after an HTML comment*. The count is right. One of the four members does not exist:
the breadcrumb carries `九部门` ZERO times.**

The breadcrumb's served text, read in full, is `首页 > 省教育厅 > 信息公开 > 政策文件 > 行政规范性文件`.
It ends one closing tag before the heading begins, which is why a reader scanning a context window around
each hit sees the breadcrumb immediately before an occurrence and attributes the occurrence to it.

The five raw occurrences, classified by **the element that holds each one** rather than by the text near it:

| | Element | Status |
|---|---|---|
| 1 | `<meta name="ArticleTitle" content="…">` | an attribute — served bytes, and not text at all |
| 2 | `<title>` | the document's own title, served and painted in the browser tab |
| 3 | `<h2>` | the article heading, immediately after the breadcrumb's `</p>` |
| 4 | `<span style="font-weight: bold;">` in a centred `<p>` | the document's title line above the body |
| 5 | `<p id="sc_title">` inside `<div style="display:none">` | **served and painted by nothing** |

So: **5 in the raw bytes, 1 in `<head>`, 3 in `<body>` prose, and four in served text if the `<title>` is
counted — which it must be, since it is the member the enumeration was reaching for.** The correct fourth
member is the document's `<title>` element, not the breadcrumb.

**This is this row's own class recurring for the fourth time, and the cause is identical each time: an
instrument that reads a window of text around a hit cannot tell which element holds it.** Cell 3 met it
twice (a clause count that returned `0 of 8` because this host serves its body in one element node; a money
needle that found `width:` declarations) and corrected a count with this same enumeration beside it; cell 5
met it once (an Arabic search that matched undiacriticised forms). **A correction's own illustration is
written in the same breath as the correction and is tested by nothing** — which is cell 3's correction 5,
word for word, filed eleven hours before this one and about the same kind of sentence.

**Repair applied in both editions in this run**, with the element classification put into the annotation so
the claim is checkable rather than assertable, and with the two facts the enumeration was missing — the
`display:none` repetition and the `<meta>` attribute — stated. **The body does not carry this claim and no
sentence a reader reads was wrong.** The annotation is served bytes, which is why it is repaired and not
noted.

---

## 6. The flip bill, measured — and the archive half is HALF PAID, not paid

The gate wrote: *both of this piece's registers were swept into `claim-registers.json` and
`citation-identity.json` by the kindergarten row's cell 7 this evening, so the archive halves of the bill
may already be paid; **that must be read from the registers and not assumed from this sentence.***

**It was read, and the sentence is false.** Both files hold exactly two `jyt.hunan.gov.cn` rows, and they
are:

- `…/202605/t20260511_33973514.html` — **this piece's first register.** Present in both. ✅
- `…/202608/t20260818_34046631.html` — **the kindergarten row's register, not this piece's.**

**This piece's second register, `…/202509/t20250919_33808421.html`, has ZERO rows in either file.** So the
flip takes `qa_claim_registers` **435 → 436** and `qa_citation_identity` **308 → 309**, and cell 7 owes one
row in each.

*The gate was right to distrust its own sentence, and the distrust is what caught this: the 2026-12-02
Brunei flip red three gates on a bill two artefacts said was already paid, and the difference between that
day and this one is a single `json.load`.*

**The annotation bill, measured against the SERVED body with the hand-off stripped** (the 2026-12-02
lesson), by importing `qa_annotation_figures` and replacing only its population:

- **32 annotation quantities** over both editions, in **15 distinct tokens**
- **3** already appear in their own served body
- **0** carry a provenance row today
- **12 OWING PROVENANCE**, payable at cell 7

`024545`, `03006`, `03008`, `08`, `162117`, `180,686`, `200`, `202605`, `3,925`, `34,653`, `56`, `58`.

**This is the smallest bill of this edition by a wide margin** — the kindergarten row owed 31 of 55 and the
Palestine row 72 of 72 — and **exactly ZERO of the twelve is a figure about education.** Eight are register
index, registration or path fragments and a clock fragment; two are byte counts; one is an HTTP status;
three are counts this desk made of the register's own markup. **#114's yield here is 0 of 12**, the first
zero this edition has recorded, and the cause is the piece's own finding: *this register publishes no
figure about education, so its annotation has none to carry.*

---

## 7. Disposition

**PASS WITH ONE CORRECTION, applied in both editions in this run.** The three claims the Arabic gate spent
this cell's independence on all hold, two of them by a route the drafter did not use and one of them proved
more completely than it was claimed. The row moves to **6 of 8** and owes cell 7 (hero still, og card, the
pair placed held, 12 provenance rows and one row in each archive register) and cell 8.

**Nothing in this piece reads as a verdict on a government.** It reports an order of preference a province
wrote down, the three places that order sends money, and the figures the register does not print. The
fairness test is met.
