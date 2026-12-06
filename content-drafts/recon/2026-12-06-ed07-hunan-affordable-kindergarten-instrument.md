# Recon — Edition 07, candidate D: the instrument, read in full · 2026-12-06, the daily run

**Three documents on two hosts, every one fetched DIRECT from this runner today, no archive in the loop.**
This file is the evidence behind
`content-drafts/briefs/2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty-brief.md` and it also
carries **a measured correction to this operation's own recon record** (§4), which binds every later piece
that cites this host.

Candidate D was anchored by the 2026-11-29 evening content run
(`content-drafts/recon/2026-11-29-ed07-china-reachability-first-party-read.md` §7) and ranked on the slate
of 2026-12-04. **That anchoring recorded the document's title, its apparatus and its sha256 and did NOT
record its URL**, so this run had to find the document again from the index — which it did in one fetch,
and which is worth a line: *a recon entry without the address of the thing it read is a reading somebody
else has to repeat.*

---

## 1. The doors, measured today

| Door | Status | Bytes | sha256 | Extracted text |
|---|---|---|---|---|
| `http://jyt.hunan.gov.cn/jyt/sjyt/xxgk/zcfg/gfxwj/` | 200 | **25,930** | — | the 15-item normative-document index |
| `…/gfxwj/202608/t20260818_34046631.html` (candidate D) | 200 | **237,841** | `4bcb967e776fb0366e3fc7f6f40d2c4a35f353144d00e233b80f3bc650d57b07` | **8,614 chars** |
| `…/gfxwj/202605/t20260511_33973514.html` (candidate C) | 200 | **34,653** | `b60b358f5af1bdecb0ba77700b3591680787fb1609d8483b61cf44ea025fe465` | **4,880 chars** |
| `…/gfxwj/202509/t20250919_33808421.html` (clean-up notice) | 200 | 180,686 | — | 5,317 chars |
| `http://www.moe.gov.cn/srcsite/A06/s3327/202202/t20220214_599198.html` | 200 | **23,027** | `5a05e550dd013398a305df7d80435bf48fa3b76e44448251bd97f4b5226663b7` | **3,225 chars** |
| `…/202202/W020220214624072515868.docx` (its annex) | 200 | **40,083** | `9f0bca9c31122b0119bba197a44bd7cff52cad6a2fc6889756fd604d655faf8d` | **3,419 chars**, 23 zip members |
| `https://flk.npc.gov.cn/api/?…keyword=学前教育法` | 200 | **552** | — | **a client-rendered shell** |

**Two documents are BYTE-IDENTICAL to the 2026-11-29 reading** — candidate D at 237,841 bytes and sha256
`4bcb967e…`, candidate C at 34,653 and `b60b358f…`. Two readings, seven days apart, same bytes.

**The extracted-character counts DISAGREE with that run and the bytes do not.** 11-29 recorded 8,836 and
8,836-ish for D and 5,012 for C; today's reader gives **8,614** and **4,880**. *With the digests identical
the difference is entirely in the two readers, and it is recorded as a property of the instrument rather
than of the document. An extracted-character count is not a measurement of a page.*

**The national law database is the Cambodia shape at a sixth address.** `flk.npc.gov.cn` answers its own
API path with **552 bytes** of an empty `<div id="app">`. The PRC Preschool Education Law is cited by both
Hunan documents as their legal basis and **this desk did not read it**, so no piece may characterise what
that law requires. *A 200 with 552 bytes behind it is not an answer.*

**`湘教发〔2019〕49号` WAS SEARCHED FOR AND NOT FOUND.** It is not among the 15 items in the province's
normative-document index; the 2025-09-19 clean-up notice (180,686 bytes, read in full) does not name it;
and a web search surfaced other provinces' 2019-era measures and no copy of Hunan's. **So the 2026
document's own statement that it revises the 2019 interim measures is quotable and its CONTENT is not
readable**, which is written into the brief as prohibition 1.

---

## 2. The instrument, counted

### 2.1 Apparatus (from the register's own metadata fields, never from the URL — see §4)

`湘教发〔2026〕43号` · unified registration `HNPR-2026-03017` · index `430S00/2026-045528` ·
`签署日期 2026-07-17` · `登记日期 2026-07-30` · `发文日期 2026-07-30` · `信息时效期 2031-07-30` ·
`所属机构 省教育厅` · `公开责任部门 省司法厅` · displayed `时间：2026-07-30 15:28`.

Issued jointly by **three** departments, named in the document's own order: 湖南省教育厅 (Education),
湖南省财政厅 (Finance), 湖南省发展和改革委员会 (Development and Reform). **No individual signs it.**

The method's own closing clause: `本办法自印发之日起施行，有效期5年` — in force from the date of issue,
valid five years. Accreditation itself: `认定有效期为3年` — valid three years, then re-accreditation.

### 2.2 Layer one — fourteen pass/fail items

Header, quoted: `第一部分 基础评价项（任意一项不满足，即不予认定）`.

Fourteen numbered items (1–14 derived by enumerating the annex, not by trusting a stated total), under six
headings: **方向正确 1** (item 1) · **资质完备 7** (2–8) · **队伍稳定 2** (9–10) · **办园规范 2** (11–12) ·
**保教科学 1** (13) · **收费合理 1** (14). 1+7+2+2+1+1 = **14**.

**Items 2 to 8 — the seven under 资质完备 — are each a document the kindergarten does not write:**
办学许可证 · 民办非企业单位登记证书 · 食品经营许可证 ·
托幼机构卫生保健评价合格报告 (from a medical body the health commission designates) ·
消防验收合格意见书 (police, fire or housing-and-construction) ·
园舍产权证书, or a lease with a stable relationship and no dispute during its term ·
and **conditionally**, `使用校车的`, a 校车许可证 with a qualified attendant and a licensed driver.

### 2.3 Layer two — thirty-one scored items, 100 points, 80 to pass

Header, quoted: `第二部分 重要评分项（共100分，80分及以上可通过认定）`.

| Category | Stated maximum |
|---|---|
| 方向正确 | 2 |
| 硬件达标 | 15 |
| 队伍稳定 | 15 |
| 办园规范 | 34 |
| 保教科学 | 34 |
| **Sum** | **100** |

**DERIVED TWO WAYS AND THE TWO AGREE.** The five stated category maxima sum to 100; and the thirty-one
items' own stated values, parsed one by one, also sum to 100 (items 8 and 19 needed reading by hand at 3
and 4 because the parser's lookahead missed them — recorded because a parse that needs two manual repairs
is a parse whose total is only as good as the repair).

**THIS PUBLICATION'S ARITHMETIC, labelled as such wherever it appears.** The pass mark leaves a margin of
**20**. Scoring zero in one category with full marks elsewhere gives: 方向正确 → **98**, 硬件达标 →
**85**, 队伍稳定 → **85**, 办园规范 → **66**, 保教科学 → **66**. Both fifteens together → **70**.
**So exactly two of the five categories are individually fatal and the physical plant is not one of them.**

The fifteen hardware points are measured quantities, quoted from the annex: outdoor play area **not less
than 4 m² per child**, greening **not less than 2 m² per child**, an activity room **not less than 70 m²**
and **105 m²** where room and dormitory are combined, activity rooms **on the third floor or below**,
buildings **standalone at four classes and above**, picture books **not fewer than 10 per child** with
**no more than 5 copies** of any title.

### 2.4 Layer three — twelve of the thirty-one are all-or-nothing, worth 44

Counted by searching the scored section for `记0分`: **twelve items**, with their own stated values —
no. 6 staffing ratios **4**, no. 7 certification 100% **3**, no. 8 social insurance and housing fund **3**,
no. 13 liability and food-safety insurance **3**, no. 18 health checks **4**, no. 20 class sizes **3**,
no. 21 two-line accounting **2**, no. 22 the children's meal account **3**, no. 24 play as the basic
activity **5**, no. 25 educational content and school-readiness **5**, no. 26 lawfully approved teaching
resources **5**, no. 28 the in-house research system **4**. **Sum 44.**

**Eleven say `本项记0分`; no. 6 says only `有下列情形之一的，记0分`.** Counted in, with the wording
difference recorded, because the effect is identical and the phrasing is not.

### 2.5 The procedure, quoted

County application → **county review**, `评分达到80分及以上的初步认定`, published on the county's own
portal → **municipal re-check of not less than 15%** by on-site sampling, and
`抽评结果与县市区认定结果不一致的，以市州认定结果为准` — where the two disagree the municipal result
prevails → the municipal list published, then issued by document → the annual summary filed with the
province **by 31 August**.

Rectification: `整改期原则上不超过3个月`, with the year's per-child subsidy **suspended during it**.
Cancellation on failed rectification, a major safety incident or serious misconduct: status and that year's
awards withdrawn, and **no re-application accepted for three years**.

**Kindergartens already accredited and inside their validity period do NOT re-apply**
(`无需重新认定`) — so the instrument's own transition clause means its score sheet reaches new applicants
and re-accreditations first.

---

## 3. The national instrument above it, and the thing it does not do

`教基〔2022〕1号`, the MOE notice issuing 《幼儿园保育教育质量评估指南》, signed `2022年2月10日`, passed at
the ministry's party group meeting of `2022年1月18日`, information index `360A06-05-2022-0002-1`.

- Its stated structure: `5个方面，共15项关键指标和48个考查要点`.
- **COUNTED INDEPENDENTLY FROM THE ANNEX, which is a second route to the same number.** The annex holds
  **A1–A5**, **B1–B15**, and its 考查要点 column holds **exactly 48 paragraphs** — derived by stripping
  every tag out of `word/document.xml`, discarding the five table and title headers and the twenty A/B
  labels, and counting what is left: 73 − 5 − 20 = **48**. *The notice says 48 and the annex holds 48.*
- **AND THE ANNEX ASSIGNS NO MARKS.** A search for `\d+\s*分` over its 3,419 extracted characters returns
  **an empty list**. The national instrument names what to look at and attaches a mark to nothing.
- `各省（区、市）要结合实际，完善本地质量评估具体标准` — provinces are to complete the local specific
  standards.
- `将幼儿园保育教育质量评估结果作为…民办园年检、普惠性民办园认定扶持等方面工作的重要依据` — the result is
  an important basis for private-kindergarten annual inspection and **the accreditation and support of
  inclusive private kindergartens**, which is the Hunan instrument by name.
- Basic principle 3: `切实扭转"重结果轻过程、重硬件轻内涵、重他评轻自评"等倾向` — reverse the tendencies
  of valuing results over process, **hardware over substance**, and external over self-evaluation.
- Cycle: self-assessment **once a semester**; county supervision **every 3 to 5 years**; class observation
  **not less than half a day**, external coverage **not less than one third** of classes; and
  `严禁用直接测查幼儿能力和发展水平的方式评估` — directly testing children's ability is **forbidden** as a
  way of assessing a kindergarten.

**THE FAIR READING, written here so no later cell has to invent it.** The guide's own `环境创设` contains
`空间设施` as one of two indicators, so the national instrument is not hardware-blind; and Hunan's two
heaviest categories, 办园规范 and 保教科学, are **68 of 100** between them, which is the guide's stated
priority expressed as weight. **The honest description is that the province put two thirds of its marks on
substance and kept a fifteen-point residue called hardware, while moving the building's paperwork into the
layer where one failure refuses.** *A piece that read this as defiance would be taking the posture this
edition's scope rule forbids, and would also be worse journalism: the arithmetic points both ways and the
architecture is the finding.*

---

## 4. A CORRECTION TO THIS OPERATION'S OWN RECON RECORD, measured on two of two documents

The 2026-11-29 recon §6.2 wrote: *"Paths carry their date (`202605/t20260511_…`), so a citation is
self-dating."*

| Document | URL path date | `发文日期` | Displayed `时间` | `签署日期` |
|---|---|---|---|---|
| 湘教发〔2026〕16号 (idle rural campuses) | **2026-05-11** | **2026-04-30** | 2026-04-30 08:15 | 2026-04-12 |
| 湘教发〔2026〕43号 (affordable kindergartens) | **2026-08-18** | **2026-07-30** | 2026-07-30 15:28 | 2026-07-17 |

**Two of two, and in both cases the path is LATER — by 11 days and by 19.** The path date is the page's and
not the document's.

**Binding, from today, on every piece that cites this host: take the date from `签署日期`, `发文日期`,
`登记日期` and `信息时效期`, never from the path.**

*This is #163's family from a direction it has not yet been recorded in. #163 was an instrument silent
about a property it does not extract; the Macao reading was an instrument reporting a zero that was its own
decoder; this is an instrument supplying a number that is ABOUT SOMETHING ELSE. A URL that dates the wrong
thing is worse than one that dates nothing, because it looks like evidence and it is eleven to nineteen
days wrong.*

---

## 5. What this leaves owed, named so it stays visible

1. **`湘教发〔2019〕49号` is unread** and the brief forbids every sentence that would need it. If a later run
   reaches it, the comparison piece is a second row and not a repair of this one.
2. **The PRC Preschool Education Law is unread** — `flk.npc.gov.cn` is a shell. Both Hunan documents and
   the national guide cite it; no piece may say what it requires.
3. **No accreditation count, no fee figure, no kindergarten name, no denominator.** 附件2 is a blank form
   with columns for `普惠性民办幼儿园认定数` and `普惠性民办幼儿园在园幼儿数`; **no filled copy was
   reached.** *A form with a column for a number is not a number.*
4. **Candidate C stays open and is now cheaper**, because its register was re-read today and is
   byte-identical. Its one clause that touches this row — closed rural schools' buildings go **first** to
   rural preschool provision — is available to this piece as context and is not its subject.
   **CORRECTED AT CELL 6 ON 2026-12-06, AND THE CORRECTION IS THIS FILE'S OWN DEFECT: THAT CLAUSE IS NOT
   WHAT THE REGISTER RANKS FIRST.** The notice sets out **eight** modes of reuse, numbered `（五）` to
   `（十二）`, and the first is `优先用于教育事业` — priority use for the education cause. Rural preschool
   is the **first-named member of an open list inside that heading**,
   `用于发展乡村学前教育、校外教育、教职员工周转宿舍等`, and the list ends in `等`. **Two spans this file's
   reading produced do not occur on the register at all:** `优先用于农村学前教育` (zero occurrences — the
   register's wording is `乡村学前教育`, not `农村学前教育`, which is also zero) and
   `适龄农村儿童就近入园入学` (zero — the register prints `农村适龄儿童`, the two words the other way round).
   Both were carried into the brief and into both served bodies and were repaired at cell 6, searched over
   the **raw served bytes** and not only over extracted text. *A recon's paraphrase is read by every later
   cell as a quotation; this one was, three cells running, and no cell before the Verifier re-opened the
   document it came from. The rule the §4 correction below states about a DATE applies to a CLAUSE: take it
   from the register's own field, never from a reading of it.*
5. **The slate's own outstanding job is still outstanding:** candidate G needs a second substantive
   register, and G and I must stop sharing one index. Not done today; content took the run.
