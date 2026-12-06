# Recon — Edition 07, candidate C: the idle-campus notice read in full · 2026-12-06, the EVENING content run

**Candidate C of the Edition 07 slate, anchored by the 2026-11-29 reachability read §7 and left open by the
2026-12-06 daily run's recon, which called it *"cheaper now, because its register was re-read today and is
byte-identical."*** This file is the evidence behind
`content-drafts/briefs/2026-12-06-hunan-idle-campuses-eight-afterlives-brief.md`.

**The register was opened in this run as a side-effect of VERIFYING another piece.** Cell 6 of
`2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty` found two quoted Chinese spans that occur
zero times on this document, chased them into the raw bytes, and in doing so read the whole notice — eight
ranked clauses the kindergarten piece takes one sentence from. *A finding that needs its own structure is a
new row, not a longer section; this is the second row this week to arrive out of another piece's cell
rather than from a slate sweep.*

---

## 1. The doors, measured in this run

| Door | Status | Bytes | sha256 | Reading |
|---|---|---|---|---|
| `…/gfxwj/202605/t20260511_33973514.html` 湘教发〔2026〕16号 | **200** | **34,653** | `b60b358f5af1bdecb0ba77700b3591680787fb1609d8483b61cf44ea025fe465` | **THIRD reading**, byte-identical to 2026-11-29 and to the 12-06 morning |
| `…/gfxwj/202509/t20250919_33808421.html` 湘教发〔2025〕32号 | **200** | **180,686** | — | second reading, identical |
| `…/gfxwj/` the normative-document index | **200** | **25,930** | — | second reading, **exactly 15 document links** |

**Two registers, both read in served text in this run, and the principal one on its third byte-identical
reading across eight days and three readers.**

---

## 2. A SECOND MEASURED BINDING ON THIS HOST, and it is not the date rule

The 12-06 morning recon made the date rule binding: take the date from `签署日期` / `发文日期` /
`信息时效期`, never from the URL path. **This run found a second property of the same host, and it was
found the expensive way — it is what made the kindergarten piece's two false spans possible.**

**`jyt.hunan.gov.cn` SHATTERS STRINGS ACROSS ELEMENTS AND SEPARATES LIST ITEMS WITH `&ensp;` (U+2002).**
Three instances, measured on two documents in this run:

1. **湘教发〔2026〕43号, Part One's heading.** Served as **four consecutive `<span>` elements**, broken
   after `（任`, after `意一` and after `项`. Continuous in the rendered text, discontinuous in the bytes.
   **This publication's own `qa_citation_identity --emit` reports that heading `absent` and Part Two's
   `found` for exactly this reason.**
2. **湘教发〔2026〕43号, Part Two's heading.** Separator is `&ensp;` (U+2002), not a plain space.
3. **湘教发〔2026〕16号, the signature block.** Each of the nine department names is its own element,
   separated by `&ensp;`, and **the signing date is shattered into six elements** — `2026` `年` `4` `月`
   `12` `日`.

**BINDING, from today, on every piece that cites this host: a quoted span is confirmed against the RAW
SERVED BYTES, never against extracted text alone, and an enumeration is counted from the elements rather
than from a separator.** *An extractor that joins elements can read a string the register did not serve as
one, and an extractor that splits on spaces can miss an item the register separated with U+2002. The first
failure mode produced two published spans that do not exist; the second would silently undercount a list of
nine. Both are #163's family: the instrument's model of the document is the thing being measured.*

---

## 3. 湘教发〔2026〕16号, counted

### 3.1 Apparatus, from the register's own metadata fields

`湘教发〔2026〕16号` · index `430S00/2026-024545` · unified registration `HNPR－2026－03006` ·
`签署日期 2026-04-12` · `登记日期 2026-04-27` · `发文日期 2026-04-30` · `信息时效期 2031-05-05` ·
`所属机构 省教育厅` · `所属主题 教育` · `公开方式 政府网站` · `公开范围 全部公开` ·
`公开责任部门 省司法厅` · displayed `时间：2026-04-30 08:15`.

Closing clause: `本通知自2026年5月6日起施行，有效期5年` — in force from **6 May 2026**, valid five years.
Issued by the department's office on `2026年4月30日`; signed `2026年4月12日`. **The URL path reads
`202605/t20260511` and is ELEVEN DAYS LATER than `发文日期`** — the second of the two data points behind
the date rule.

**`经省人民政府同意`** — with the agreement of the provincial people's government.

### 3.2 NINE departments, enumerated from the signature block and not from the stated total

The document says `九部门` **four times**. The signature block names nine, and they were counted from the
elements because `&ensp;` separates them:

1. 湖南省教育厅 — Education
2. 湖南省发展和改革委员会 — Development and Reform Commission
3. 湖南省财政厅 — Finance
4. 湖南省自然资源厅 — Natural Resources
5. 湖南省住房和城乡建设厅 — Housing and Urban-Rural Development
6. 湖南省农业农村厅 — Agriculture and Rural Affairs
7. 湖南省审计厅 — **Audit**
8. 湖南省供销合作总社 — the Federation of Supply and Marketing Cooperatives
9. 共青团湖南省委 — the Communist Youth League's Hunan Provincial Committee

**The stated total and the enumeration agree at nine.** **No individual signs it**, and no individual is
named anywhere in either register — checked by searching both for 厅长, 主任, 部长 and 书记: **zero
occurrences in each.**

### 3.3 The cause, in the register's own words

`随着我省新型城镇化加速推进，农村人口不断向城镇流动和聚集，一些农村公办中小学校（含教学点、幼儿园，下同）`
`因生源减少、办学效益降低及布局调整等被撤并，部分校园校舍闲置`

Rural **public** primary and secondary schools — **and the parenthesis matters: `含教学点、幼儿园，下同`,
teaching points and kindergartens included, and so throughout** — merged and closed for **declining
enrolment, falling operating efficiency and layout adjustment**, leaving campuses and buildings idle.

**The register states a cause and supplies NO data for it.** No count of closures, no enrolment series, no
denominator, no money. *That absence is the brief's first prohibition and it is the number a reader will
want most.*

### 3.4 THE SPINE: EIGHT ranked modes of reuse, `（五）` to `（十二）`

Under heading `三、合理选择盘活利用方式` — rationally choose the mode of reactivation and use:

| | Clause | What it is | Named responsible bodies |
|---|---|---|---|
| 1 | `（五）优先用于教育事业` | **priority use for education** | 省教育厅 + municipal and county governments |
| 2 | `（六）服务农村公益事业` | rural public-welfare causes | 发展改革委, 农业农村厅, 财政厅, 供销合作总社, … |
| 3 | `（七）服务集体经济发展` | the village collective economy | 农业农村厅, 发展改革委, 供销合作总社, … |
| 4 | `（八）服务县域经济发展` | the county economy | 自然资源厅, 财政厅, 教育厅, … |
| 5 | `（九）综合改造开发利用` | comprehensive redevelopment | 自然资源厅, 农业农村厅, … |
| 6 | `（十）保护历史文化老校` | protect historic and cultural old schools | 教育厅, 发展改革委, … |
| 7 | `（十一）拆除安全隐患老校` | **demolish unsafe old schools** | 教育厅, 住建厅, 自然资源厅, 财政厅, … |
| 8 | `（十二）其他盘活利用方式` | other modes | municipal and county governments |

**Education is first and demolition is seventh of eight.** The eighth is an open residue.

**Inside clause 1 the first-named use is rural early childhood**, and the list is OPEN:
`用于发展乡村学前教育、校外教育、教职员工周转宿舍等` — developing **rural preschool education**,
out-of-school education, staff rotation dormitories **等**. Its aim clause:
`保障农村适龄儿童就近入园入学` — so that rural children of age enter kindergarten and school near home.

**Clause 2 names NINE public-welfare uses**, and that list is open too (`等农村公益事业`):
乡村养老院 · 文化场所 · 农家书屋 · 卫生室 · 托育机构 · 留守儿童关爱中心 · 农村社区服务设施 ·
流动供销服务点 · 乡村全民健身中心（站、点）. **Two of the nine are themselves about children** — a
childcare institution and a **left-behind-children care centre**.

**Clause 7's demolition test is GRADED, quoted:** `经鉴定确认为D级危房` and campuses in geological-disaster
areas, mining-subsidence areas or planning red-line protection zones are demolished after due process;
those `鉴定为C级危房或无利用价值`, long unrepaired and of poor build, are demolished
`充分征求有关意见后` — after opinions have been fully sought. Afterwards the land is re-greened or
reclaimed under the urban-rural construction-land `增减挂钩` linkage policy.

### 3.5 THE SHARPEST FINDING: the proceeds are wired back into education, TWICE, and the second time as an incentive

1. **Clause 4, `（八）`, quoted:** `属于国有部分的资产所得收益作为政府非税收入上缴县级财政，严格按照`
   `收支两条线原则，统筹用于教育事业发展` — the state-owned share of the proceeds is remitted to county
   finance as **non-tax government revenue**, under the **two-line accounting** principle, and **pooled for
   the development of education.**
2. **Section 四 orders the finance department to build a mechanism, quoted:**
   `建立盘活处置收益用于教育事业的情况与相关教育转移支付资金安排挂钩的奖补机制，对干得好、有实效的地区`
   `给予配套奖补` — a reward-and-subsidy mechanism **linking** whether disposal proceeds went to education
   **to the arrangement of education transfer-payment funds**, with matching rewards for areas that do well.
3. **And the work itself is a budget factor, quoted:**
   `盘活利用工作将作为省级分配相关教育资金的因素，对成效显著的县（市、区），予以倾斜支持`.

*A school building's afterlife is tied to the next education budget in three separate clauses. That is the
piece.*

### 3.6 A DEMOGRAPHIC PEAK, NAMED IN THREE STAGES

`要充分考虑人口变化影响和城镇化因素，针对在校学生迎峰、达峰、过峰各个阶段，因地制宜加强各学段校舍、`
`教育资产的规划布局，严格学校新建项目的论证审批，从源头上严防新的闲置`

Take full account of population change and urbanisation, addressing **`迎峰、达峰、过峰`** — approaching
the peak, reaching the peak and passing the peak — of enrolled students; and **strictly review the approval
of new school building projects, to prevent new idleness at source.**

*An education register naming three stages of a student-population peak, and ordering construction approval
tightened because of it, is the rarest kind of sentence in this corpus: a state describing its own
demographic turn in its own vocabulary. It is quoted and NOT extrapolated — the register gives no year for
any of the three stages and no number for any of them.*

### 3.7 The procedure, and the other counted lists

**Four procedural steps, `（一）` to `（四）`**, under `二、规范盘活利用工作程序`: precise inventory and
verified registration · clarify property rights and classify · draft and execute a plan · update
registration and write off.

- **`（一）` names SEVEN kinds of body** the county government must organise: 教育 · 发展改革 · 财政 ·
  自然资源 · 住建 · 农业农村 · 共青团组织 — and the list is open (`等部门`).
- **It names SEVEN attributes to be surveyed:** 位置 · 数量 · 质量 · 占地面积 · 建筑面积 ·
  土地使用权 · 房屋所有权 — also open (`等情况`).
- **`（四）` is the one that ends a school as an institution:**
  `核销的学校应在全国教育事业机构代码管理系统里撤销学校机构代码` — a written-off school has its
  institution code **revoked in the national education-institution code management system.** Movable
  teaching and living equipment with use value — desks and chairs, instruments, books — transfers in full
  to the schools being kept, under the principle `物随生流、合理调配、集中使用`, *goods follow the
  students*; what has no use value is scrapped through the state-asset disposal process.
- **Timeline and principle:** `利用3年左右的时间` — about three years — under
  `尊重历史、着眼长远、因地制宜、综合利用`, and `确保闲置校园校舍应用尽用` — every one that can be used
  shall be used. **Cities may follow it by reference** (`城市现有公办中小学校…可参照执行`).
- **Section 四 gives each of the nine a duty.** Education leads the survey; finance supervises the proceeds
  and builds the incentive; natural resources answers title searches; housing and construction directs the
  safety appraisal; agriculture and rural affairs registers assets given to village collectives and enters
  them in the `全国农村集体资产监督管理平台`; **audit audits the compliance, truthfulness and
  effectiveness** of the whole exercise; and **the Communist Youth League assists with the inventory of
  idle `希望小学` — Hope Primary Schools**, the donor-funded schools of its own programme.
- **Recovery:** campuses already illegally occupied, privately auctioned or rented out
  `要依法依规收回` — are to be recovered.

---

## 4. The second register: the department's own rulebook, counted by itself

`湘教发〔2025〕32号`, *Announcement publishing the results of the clean-up of the Provincial Education
Department's normative documents*, index `430S00/2025-162117`, unified registration `HNPR-2025-03008`,
`签署日期 2025-08-15`, `发文日期 2025-09-03`, 所属主题 `法制`. It cleaned up every normative document of
the department in force and published before **`2025年7月15日`**, and states its result in three numbered
clauses:

- **`62件规范性文件继续有效`** — 62 remain in force, catalogued in annex 1 (`继续有效的规范性文件目录（62件）`).
- **`3件规范性文件宣布失效`** — 3 declared lapsed.
- **one repealed** (`予以废止`), 湘教发〔2023〕39号.
- Annex 2 is `决定废止/宣布失效的规范性文件目录（4件）` — **4 items, which is the 3 and the 1.**

**AND A COUNT DISCIPLINE IS OWED HERE, measured in this run so the brief can forbid the wrong one.** A
regular expression over the extracted text finds **58 document-number strings, 56 distinct**, against the
register's own stated 62 + 4 = 66. **The shortfall is the EXTRACTOR's**: the served table breaks document
numbers across cells and lines — `湘教发` then a line break then `〔2021〕27 号`, and
`湘教发 〔2021〕 4号` with spaces inside the brackets. *This is §2's binding meeting a count: the register's
own stated totals are the figures, and a number produced by a pattern over this host's extracted text is a
measurement of the pattern.*

**Neither `湘教发〔2019〕49号` nor `湘教发〔2026〕16号` appears in this announcement** — the first because
it is not among the 62 in force, the second because it was issued eight months after the clean-up's
cut-off. *The first of those two facts belongs to the kindergarten row's unread predecessor and is recorded
here because this is the register that could have carried it; it is a CROSS-LINK and not this piece's
finding.*

---

## 5. What this leaves owed, named so it stays visible

1. **No count of anything.** Not one closed school, idle campus, affected child, square metre or yuan is on
   either register. The brief forbids every sentence that would need one.
2. **No outcome.** The notice is an instrument of April 2026 in force from 6 May 2026, and **nothing read
   here reports what has happened under it.** No county plan, no inventory result, no reward paid.
3. **The national instruments above it are unread.** The notice cites no national document by number in the
   passages read; the 增减挂钩 land policy and the state-asset disposal process are named and not read. No
   sentence may describe what either requires.
4. **`希望小学` as a programme is unread.** The notice names the Youth League's role in inventorying idle
   Hope Primary Schools; the programme's own register was not opened. Reportable as the clause says it, not
   as a description of the programme.
5. **The Editor's standing condition is NOT met by a named human on either register, for the second
   consecutive commission on this host.** Both are signed by institutions only, and the one `gov.cn` page
   that does name a Hunan official is a college-liaison leadership page with nothing to do with either
   instrument. *The kindergarten row settled this by carrying named INSTITUTIONS and saying so in its own
   text; a second row doing the same is a pattern the Editor should weigh at cell 3 rather than a
   precedent this file may invoke.*
