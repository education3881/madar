# Editor's five-test verdict — `2026-12-06-hunan-idle-campuses-eight-afterlives` · cell 3 · 2026-12-06

**PASS, with FIVE corrections applied in-run, one fabricated finding of this cell's own DISCARDED, and a
sixteen-instance DEFECT found in a DIFFERENT piece and NOT repaired, for a reason given below.**

Draft at `content-drafts/drafts/2026-12-06-hunan-idle-campuses-eight-afterlives.md`; brief at
`content-drafts/briefs/…-brief.md`; recon at
`content-drafts/recon/2026-12-06-ed07-hunan-idle-campuses-eight-afterlives.md`.

**Served body 1,466 words, inside the brief's 1,100–1,500.** The first piece on this host in three to clear
its own word ceiling: the two before it overran a 900–1,300 ask by 417 and 531 words and the Editor took
both overruns. *The brief set this ceiling where the drafter would actually land rather than where the
house style would prefer, and the measurement says the ceiling was the right one.* `dek 194/200 ·
title 39/100`.

---

## THE SPINE, RE-DERIVED BY A ROUTE THAT SHARES NO STEP WITH THE DRAFTER'S

The drafter flattened the page to a character stream and ran regexes over it. This cell read the page's own
**element structure** — every `<p>`, `<td>`, `<div>` and `<span>` as a separate node — and then, where that
failed, the clause markers inside the one node this host actually serves.

| What the body claims | Drafter's route | Editor's route | Verdict |
|---|---|---|---|
| **eight** modes of reuse, 五–十二 | clause markers over flattened text | markers inside §三, bounded by 三、 and 四、 | **8, identical; （十三） absent, so no ninth** |
| **nine** departments | signature block | nodes that are EXACTLY a department name, `&ensp;` boundaries preserved | **9 tokens, 9 distinct** |
| **nine** public-welfare uses | split on the clause's separators | split respecting PARENTHESIS DEPTH | **9, and the drafter was right — see correction 4** |
| **no** amount, rate or proportion | read the prose | money/percent/proportion needles over the whole page | **0 in prose — see correction 3** |
| the peak is quoted and NOT placed | — | the 迎峰 sentence isolated; years and digits counted inside it | **0 years, 0 digits: CONFIRMED** |
| the three money clauses | — | each located in flattened prose | **1 occurrence each** |
| **no individual is named** | 厅长/主任/部长/书记 | same four needles **plus a control that must fire** | **0, 0, 0, 0; control bites: CONFIRMED** |
| second register: **62 / 3 / 1 / 4** | the clauses that state them | same clauses, independently | **identical; and 湘教发〔2026〕16号 and 湘教发〔2019〕49号 both occur 0 times, as the body says** |
| this desk's own pattern finds **56** | a document-number regex | re-run: 58 matches, **56 distinct** | **56, identical — see correction 5** |
| the notice's institution-code, equipment, clock and principle clauses | — | ten spans, each counted | **1 occurrence each: 核销…撤销学校机构代码, 物随生流, 利用3年左右的时间, 应用尽用, 经省人民政府同意, 本通知自2026年5月6日起施行…, 尊重历史…, 含教学点、幼儿园，下同, 保障农村适龄儿童就近入园入学, 从源头上严防新的闲置** |
| the two named duties | — | both located | **1 occurrence each** |

**Bytes and digest re-read at this cell: 34,653 and `b60b358f…025fe465`, the THIRD byte-identical reading of
this document at this desk across eight days and three separately written readers.**

---

## THE TWO TIMES THIS CELL'S OWN INSTRUMENT WAS THE DEFECT

Recorded first because both would have been published as disagreements with the drafter.

**1. THE CLAUSE COUNT CAME BACK `0 of 8`.** The node reader found 8 clause markers nowhere, because
**this host serves its entire document body inside ONE element node** — 13 nodes with text on a 34,653-byte
page — so a regex anchored at a node's start can never see a clause that is 2,000 characters into it. The
instrument was silent about a property it does not extract, and its silence read exactly like a
disagreement. *#163 for the sixth time in nine days, and the first time this operation has met it inside
the cell built to catch it.* Re-derived from the single body node: **8, 五 through 十二, no 十三.**

**2. THE MONEY NEEDLE FOUND `100%` AND `50%`** on a page whose body the drafter says carries no rate at
all. Both are **`width:` declarations inside a `<style>` block**. With `<script>` and `<style>` stripped and
every attribute gone, the prose carries **0 money tokens, 0 percentages and 0 proportions** — and the needle
was proved live on a synthetic string that does carry a rate, so the zero is a reading and not a dead
regex. *The needle was correct and its POPULATION was wrong: a money check run over raw bytes reads a
stylesheet as a rate. #57 pointed at a needle rather than at a count — count against the population the
CLAIM is about, which here is prose and not bytes.*

---

## THE FINDING THIS CELL DISCARDED, AND WHY IT IS RECORDED ANYWAY

Mid-cell this Editor measured what looked like a corpus-wide defect: **772 "phantom" quoted tokens across
98 article files, 89 of them SERVED.** The classifier was *≥4 ASCII words and no digits ⇒ not a register
string*. It is **wrong**, and the examples say so at a glance: `'Only 17% of previously exempt schools…'`,
`"Ofsted's Chief Inspector, Amanda Spielman, said"`, `'Ofsted confirms changes to education inspection'`
are **genuine quotations from English-language registers.** English registers are quoted in English, so the
heuristic classified the corpus's real evidence as residue.

**The 772 is withdrawn in full. It is a fabricated defect and it read exactly like a found one** — which is
this repository's own stated warning, met from the inside on the same evening that two *real* defects were
being repaired three screens away. *The instrument that produced it was never tested against a control, and
the control was free: look at the strings.*

---

## WHAT SURVIVED THE DISCARD, PROVED LOCALLY, AND IT IS A PRECISE PROPERTY OF ONE OF THIS OPERATION'S OWN GATES

`qa_citation_identity`'s `straight-single` pattern matches **10 to 260 characters** between two straight
single quotes. So:

> **A quoted register string SHORTER THAN TEN CHARACTERS cannot be matched as a token, and its own quotation
> marks then act as OPENERS for the prose around it — so the gate lifts this publication's connective
> English and asks somebody else's register whether it serves it.**

That is testable, and it was tested. In this piece's `sources[]` the gate was extracting **four tokens no
register serves**: `"and the page's own displayed time reads"`, `'and its two annexes are headed'`,
`'CITED SIXTH FOR THE THREE CLAUSES…'` and `'公开责任部门： carries'`.

**CORRECTION 1, APPLIED AND PROVED.** Every quoted register string under ten characters is now presented
**bare** — the field labels, the short values, D级危房, C级危房, 迎峰、达峰、过峰, 经省人民政府同意,
利用3年左右的时间, 充分征求有关意见后, 应用尽用 — and quotation marks in this annotation now mark only
strings the gate can read. Measured either side with the gate's own extractor imported:
**tokens no register serves 4 → 0, real quotations lost 0, and all 22 remaining tokens present on a register
read from disk.**

**THE FOURTH PHANTOM WAS INVISIBLE TO THIS CELL'S FIRST THREE DETECTORS**, because `公开责任部门： carries`
is CJK-dominant and the detector filtered on Latin script. It was found only once the definition of a
phantom stopped being a shape and became a test: **a token no register serves.** *An absence is testable and
a "looks like our prose" is not — #163 on this cell's own detector, the second time in one evening.*

---

## THE DEFECT IN ANOTHER PIECE, MEASURED AND DELIBERATELY NOT REPAIRED

The same property was measured on `2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty`, which is
**HELD and flips on 2026-12-11**, against all ten of its registers loaded from disk (four HTML, five text
and the `.docx`, 45,264 characters):

**16 of its 48 extracted tokens are absent from every register it cites, and all 16 are this desk's own
English connective prose.** `"and the page's own displayed time reads"`, `'CITED SEVENTH FOR THE CLOCKS'`,
`'SIGNED BY THE MINISTRY AND BY NO INDIVIDUAL'`, a 230-character run beginning
`"and it is counted in because the effect on the item's score is identical"`, and twelve more.

**The repair was attempted and REFUSED BY ITS OWN GUARD.** Applied iteratively, the rule took the phantoms
from **16 to 7** and **lost two real quotations from the national guide** — `评估内容主要包括办园方向…` and
`坚持科学评估。完善评估内容…` — because unquoting one string re-pairs the quotes around it and can swallow a
neighbour. *A transform that fixes nine instances and destroys two pieces of evidence is not a repair, and
the guard that refused it is the only reason this is a verdict and not an erratum.*

**So it is handed on rather than forced.** The run that flips that piece on 2026-12-11 must touch the file
anyway; the rule is proved, the population is measured at 16, and the repair wants to be made **site by
site** rather than by a global replace. **Nothing is published wrongly in the meantime:** the sixteen are
not false statements in the body, they are artefacts of how a gate reads our punctuation, and
`qa_citation_identity --check` gates coverage rather than absence, so no build reds. What they cost is the
*measurement* — every one would enter the register as a quotation we attributed and the register does not
serve, inflating this operation's own 34.4% with observations about our own commas. *A row that reads
`absent` because of our punctuation is an observation about us, not about the world.*

---

## Test 1 — Is it true?

**Pass.** Every load-bearing number is derived twice by routes sharing no step, and the three that were not
are now: the eight, the nine departments and the nine uses.

**CORRECTION 2, APPLIED, AND IT IS THE GCC ROW'S OWN LESSON ONE WEEK LATER.** The annotation said *the
document states 九部门 four times and the enumeration agrees with it at nine.* **All four occurrences are the
document's TITLE or the page's FURNITURE** — the heading, the breadcrumb `公开>政策文件>行政规范性文件`, the
metadata line beside the document number, and a fourth repetition of the title after an HTML comment. **The
notice's own body, 3,925 characters from its salutation to its signature block, states it ZERO times.** Now
written as it is: the nine is **stated by the title** and **enumerated from the signature block**, and this
piece takes it from the second. *A frequency claim needs its population separated from its furniture before
it is a claim at all — 2026-12-02 on a Bahraini register, 2026-12-06 on a Chinese one, and this time in an
annotation rather than a body.*

**CORRECTION 3, APPLIED.** The body's *"No amount appears anywhere"* now rests on a prose-only reading with
the stylesheet excluded, which is what the sentence always meant and not what the first measurement did.

## Test 2 — Is it new?

**Pass.** A provincial education department ranking the afterlives of its own closed schools, with the
proceeds wired back into the education budget by three separate clauses, is not reported in English
anywhere this desk can reach. **Stated as a limit of this desk's search and not as a claim about the
literature.**

And the pairing is this publication's: the notice read beside the same department's own normative-document
catalogue, so a reader can see which rulebook the instrument stands in.

## Test 3 — Is it ours?

**Pass.** Rural kindergartens and teaching points are inside the subject by the notice's own parenthesis —
`含教学点、幼儿园，下同` — and the first of the eight modes names **乡村学前教育** first. The piece is filed
`level: Both` because the register's own scope is both, not as a hedge.

## Test 4 — Is it fair?

**Pass, and this test did real work.** Three places could have carried a posture and none does.

1. **The demolition clause.** Reported with its grades and its procedure, and the one editorial observation
   — *the difference between the two grades is a consultation* — is a description of the text. The Editor
   tested whether it reads as a complaint and finds it does not: it states what the document states.
2. **The money.** Three clauses sending proceeds to education are reported as a **linkage**, with the body
   saying plainly that no sum, rate or proportion is stated. *Reporting the linkage without the number is
   the only honest form, and it is also the more interesting one.*
3. **The peak.** Quoted in the register's own three words and **not placed.** A sentence putting Hunan at
   one of the three stages would have been a demographic claim this desk cannot make, and there is none.

**No person is named anywhere in the piece**, because no person is named on either register: 厅长, 主任,
部长 and 书记 each occur zero times, with the needle proved live. Nine institutions, a document number, a
unified registration number, a signing date and a stated expiry are not an unattributable register.

## Test 5 — Does it carry its hedges?

**Pass.** Checked one by one:

- The stated cause is reported **with its stated absence of data**, in the body, not left to inference.
- Four `等` lists are reported as open where they appear.
- The 希望小学 programme is named as the Youth League's duty and **its own register was not read**, said so.
- 增减挂钩, the state-asset disposal process and 全国农村集体资产监督管理平台 are named by the notice and
  **not read**; the annotation says so and no sentence describes what any requires.
- **No outcome is claimed.** No county plan, no inventory, no reward, no reused building.
- Every date is from a register field and **none from a URL path** — and the body says the path reads
  `202605/t20260511` while the register's own 发文日期 reads `2026-04-30`, eleven days earlier.
- The second register's totals are **its own**, with this desk's 56 explained as the pattern's shortfall.

**CORRECTION 4, APPLIED — AND THE DRAFTER WAS RIGHT AND THIS CELL WAS WRONG.** The Editor's first count of
the public-welfare uses returned **10** against the drafter's 9, and the drafter is correct. The cause:
`乡村全民健身中心（站、点）` carries a `、` **inside its own parentheses**, so a depth-blind split cuts one
item into two. Re-split respecting depth: **9, and the list ends in 等.** *A separator inside a bracket is
not a separator of the list — and an Editor's disagreement with a drafter is a hypothesis until its own
instrument has been tested.*

**CORRECTION 5, APPLIED, AND IT IS THIS MORNING'S DEFECT COMMITTED AGAIN BY THE DESK THAT RULED ON IT.**
The annotation illustrated the second register's broken document numbers with two strings —
`湘教发 〔2021〕 4号` and `〔2021〕27 号` — and **both occur ZERO times in the raw bytes and ZERO times in
the extracted text.** They were invented to show a shape.

The true cause is measured: the raw bytes carry **`湘教发</span>` eleven times**, each handing the bracket
to the next span, and **exactly ONE** document number on that page is contiguous in the raw bytes at all.
Both the body and the annotation now say that, and the two invented strings are **described rather than
reproduced** — because a quotation mark in a `sources[]` entry means *the register's own words*, so
displaying a fabricated span inside one converts a repaired defect into a new one.

**THIS IS THE SHARPEST THING IN THE CELL.** This piece's own brief makes raw-byte confirmation binding on
this host, *because the row drafted this morning published two spans that occur zero times on it.* That rule
was then applied to **the thirty-two spans the body quotes** — all thirty-two confirmed present, six of
them shattered across elements — **and never to the two the annotation wrote as examples.**

> **A rule aimed at quotations does not reach the illustrations in the prose about them, because an
> illustration does not look like a quotation to whoever writes the checklist.**

*Eleven hours between the ruling and its own recurrence, in a different document, by the same desk, on the
same host. The class was named in writing and the naming did not reach the next instance — which is
2026-10-23's lesson exactly: a correction reaches the instance it was sent to; only an instrument reaches
the class.*

---

## WHAT CELL 4 INHERITS

**The host's language asymmetry binds, unchanged and re-verified at cell 2:** `jyt.hunan.gov.cn` publishes
in **no language but Chinese**, so the Arabic edition composes everything except the national ministry's own
Arabic name «وزارة التربية والتعليم بجمهورية الصين الشعبية» from `ar.moe.gov.cn`.

**This publication's own renderings, each governed by #141, and the Arabic Editor's gate at cell 5 owns the
list:** 湖南省 the province; the **nine** department names; 盘活利用 for what the notice does to a campus,
which has no settled Arabic term and is the piece's central verb; 希望小学 the Hope Primary Schools; and the
two document titles. **No Hunan register authorises any of them.**

**Cell 4 must carry the Chinese strings**, as the kindergarten row's cell 4 did. The body's evidence is
quoted text and an Arabic composition that paraphrased it would be a different piece.

**AND CELL 4 INHERITS CORRECTION 1 AS A RULE, NOT AS A REPAIR:** when it writes the Arabic `sources[]`, a
register string under ten characters goes in **bare**. The Arabic edition's own convention is guillemets
« », which the gate reads at the same 10-to-260 floor, so the property is identical in both editions and so
is the remedy.

**The rails are unchanged from cell 1 and were re-counted at this cell:** `2026-05-28-iraq-mosul-library`
at **6, declined at the cap**; `2026-07-07-lebanon-crisis-schooling` at **3**, room 3;
`2026-07-07-chad-sudanese-refugee-schooling` at **4**, room 2; `2026-05-25-bo-teacher-chalk` at **5**,
room 1 — **identical in EN and AR, as the twin limb requires, and not one is a permissible target of any
held row.** *This cell spent no slot a held row needs and writes that down, because the gate that would
catch the mistake reds at the flip.*
