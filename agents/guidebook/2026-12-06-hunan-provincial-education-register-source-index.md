# Source index — Hunan Province Department of Education, and the national instrument above it

**Row 158 of §1. Filed 2026-12-06 by the daily run's research function.** Every register here was fetched
DIRECT from this runner on 2026-12-06, in served text, with no archive in the loop. **It is this
publication's first provincial Chinese register family and its first register family for an `ECE` piece.**

## 0. The one thing to read before using this index

**Dates come from the document's own fields and NEVER from the URL path — ruling #168, earned here.** On
both documents below the path date is later than the register's own `发文日期`, by eleven days and by
nineteen. The 2026-11-29 recon recorded the opposite and was wrong for seven days.

## 1. The doors

| Door | Scheme | Status | Note |
|---|---|---|---|
| `jyt.hunan.gov.cn` | **https** | **000, no answer** | measured 2026-11-29 |
| `jyt.hunan.gov.cn` | **http** | **200** | **the only scheme that answers. A door tested on one scheme is a door not tested.** |
| `/jyt/sjyt/xxgk/zcfg/gfxwj/` | http | 200, **25,930 bytes** | 行政规范性文件 — administrative normative documents, **15 dated items**, each link carrying its own path date |
| `/jyt/sjyt/xxgk/tzgg/` | http | 200 | 通知公告 — 23 dated items (2026-11-29 reading, not re-read today) |
| `en.`, `ar.`, `english.` subdomains | both | **000** | **Hunan publishes in no language but Chinese**, and its front page contains zero occurrences of `English` or `/ar/` |

**The front page is a shell and the article pages are whole** — 133,911 bytes extracting to 4,446
characters of navigation. A front-page keyword sweep calls this register empty. Third register in this
pipeline with that shape, after `moe.gov.cn` and `eec.mn`.

**Charset `utf-8`, declared.** Unlike `dsedj.gov.mo`, which is Big5 and cost a recon a false *0 characters*.

## 2. The two documents read in full

### 2.1 湘教发〔2026〕43号 — affordable private kindergartens

`http://jyt.hunan.gov.cn/jyt/sjyt/xxgk/zcfg/gfxwj/202608/t20260818_34046631.html`
**200 · 237,841 bytes · sha256 `4bcb967e776fb0366e3fc7f6f40d2c4a35f353144d00e233b80f3bc650d57b07`**
— byte-identical to the 2026-11-29 reading, seven days apart. **8,614 characters by this desk's reader
against 11-29's 8,836: a 222-character difference entirely in the readers, since the digests agree.**

Fields: 索引号 `430S00/2026-045528` · 文号 `湘教发〔2026〕43号` · 统一登记号 `HNPR-2026-03017` ·
签署日期 `2026-07-17` · 登记日期 `2026-07-30` · 发文日期 `2026-07-30` · 信息时效期 `2031-07-30` ·
所属机构 `省教育厅` · 公开责任部门 `省司法厅` · displayed `时间：2026-07-30 15:28`.

**Issued by THREE departments and signed by no individual:** 湖南省教育厅, 湖南省财政厅,
湖南省发展和改革委员会, over `2026年7月17日`.

**Its structure, so no later run re-derives it.** The page serves **65 table rows and 265 cells**, and the
scoring annex is in them — not in paragraphs — so the cheap read is `<tr>`/`<td>` and not a flattened
character stream.

- **Part One** `第一部分 基础评价项（任意一项不满足，即不予认定）` — **14 items, 1 to 14, no gap**, under
  six headings: 方向正确 1 (item 1), 资质完备 7 (2–8), 队伍稳定 2 (9–10), 办园规范 2 (11–12), 保教科学 1
  (13), 收费合理 1 (14). **The seven under 资质完备 are each a document issued by somebody else**, the
  seventh conditional on `使用校车的`.
- **Part Two** `第二部分 重要评分项（共100分，80分及以上可通过认定）` — **31 items in five categories**:
  方向正确 **2** (item 1), 硬件达标 **15** (2–5), 队伍稳定 **15** (6–11), 办园规范 **34** (12–22),
  保教科学 **34** (23–31). **Three sums all give 100**: the five stated maxima; the 31 item values; and each
  category's own items against its own stated maximum.
- **12 of the 31 are all-or-nothing, worth 44** — items 6, 7, 8, 13, 18, 20, 21, 22, 24, 25, 26, 28 at
  4/3/3/3/4/3/2/3/5/5/5/4. **Eleven say `本项记0分`; item 6 says only `有下列情形之一的，记0分`.**
- **Measured quantities worth citing**: outdoor play ≥ **4 m²** per child; greening ≥ **2 m²** per child;
  activity room ≥ **70 m²**, ≥ **105 m²** combined with the dormitory; children's rooms on the **third
  floor or below**; standalone building at **four classes** and above; picture books ≥ **10 per child**, ≤
  **5 copies** per title; staff-to-child **1:5–1:7**, care staff **1:7–1:9**, ≥ **2 teachers + 1 carer** per
  class; class caps **25 / 30 / 35 / 30 mixed**, total ≥ **60**; minimum **3 classes**.
- **Procedure and clocks**: county review passes at **80**; municipal on-site re-check of **≥ 15%**, and
  `以市州认定结果为准` where the two disagree; annual roll filed **by 31 August**; accreditation valid **3
  years**; rectification **≤ 3 months** with the per-child subsidy suspended; cancellation bars
  re-application for **3 years**; the Measures run **5 years** from issue; already-accredited kindergartens
  inside their term do **not** re-apply.
- **What it does NOT carry**: any accreditation count, enrolment figure or fee. 附件2 is a **blank form**
  with columns 普惠性民办幼儿园认定数 and 普惠性民办幼儿园在园幼儿数.
- **Its predecessor, `湘教发〔2019〕49号`, IS NOT REACHABLE.** Not in the 15-item index; not named in the
  province's clean-up notice of 2025-09-19 (`…/202509/t20250919_33808421.html`, 200, 180,686 bytes, read in
  full). **A later run that finds it has a comparison piece, not a repair.**

### 2.2 湘教发〔2026〕16号 — idle rural school campuses

`http://jyt.hunan.gov.cn/jyt/sjyt/xxgk/zcfg/gfxwj/202605/t20260511_33973514.html`
**200 · 34,653 bytes · sha256 `b60b358f5af1bdecb0ba77700b3591680787fb1609d8483b61cf44ea025fe465`** —
also byte-identical to 11-29. **4,880 characters** by this desk's reader against 11-29's 5,012.

Fields: 文号 `湘教发〔2026〕16号` · 统一登记号 `HNPR－2026－03006` (full-width hyphens, unlike 43号's ASCII)
· 签署日期 `2026-04-12` · 登记日期 `2026-04-27` · 发文日期 `2026-04-30` · 信息时效期 `2031-05-05`.

Nine departments. **Its one clause this family turns on**: rural public schools
`（含教学点、幼儿园，下同）因生源减少、办学效益降低及布局调整等被撤并，部分校园校舍闲置`, and the
first-ranked use for what remains is `优先用于农村学前教育` so that `适龄农村儿童就近入园入学`. **It states
the cause of closure in the closing authority's own words and carries no figure for it.**

## 3. The national instrument the provincial one is built on

`http://www.moe.gov.cn/srcsite/A06/s3327/202202/t20220214_599198.html` — **200 · 23,027 bytes · sha256
`5a05e550dd013398a305df7d80435bf48fa3b76e44448251bd97f4b5226663b7` · 3,225 characters.**
`教基〔2022〕1号`, 信息索引 `360A06-05-2022-0002-1`, 生成日期 `2022-02-11`, signed `教育部` over
`2022年2月10日`.

Its annex: `…/202202/W020220214624072515868.docx` — **200 · 40,083 bytes · sha256
`9f0bca9c31122b0119bba197a44bd7cff52cad6a2fc6889756fd604d655faf8d` · 23 zip members · 3,419 characters**
from `word/document.xml`, readable with the standard library.

- **5 areas, 15 key indicators, 48 review points**, stated by the notice and **counted two further ways
  from the annex**: 73 paragraphs − 5 headers − 20 A/B labels = 48; and **16 table rows × 3 columns, the
  last column holding 49 paragraphs of which one is the header `考查要点`** = 48. The table's shape IS the
  fifteen indicators.
- **IT ASSIGNS NO MARKS.** `\d+\s*分` over all 3,419 characters returns an empty list, with the control
  that the same needle over the provincial annex fires on all 31 of its items.
- Clauses worth citing: `各省（区、市）要结合实际，完善本地质量评估具体标准` (provinces complete the local
  standard) · `将幼儿园保育教育质量评估结果作为…民办园年检、普惠性民办园认定扶持等方面工作的重要依据` (the
  result is a basis for inclusive-kindergarten accreditation) ·
  `切实扭转“重结果轻过程、重硬件轻内涵、重他评轻自评”等倾向` (reverse results-over-process,
  **hardware-over-substance**, external-over-self) · `严禁用直接测查幼儿能力和发展水平的方式评估` (testing
  the children is forbidden as a method) · class observation `不少于半日`, external coverage
  `不少于…三分之一`, self-assessment each semester, county cycle `每3—5年`.
- **The register prints these quotation marks FULL-WIDTH (`“ ”`) and a citation must carry them as served.**
  The 12-06 Arabic gate found the English body of its own piece had normalised them to ASCII while the
  annotation beside it had not.

## 4. What this family CANNOT answer, named so nobody asks it twice

- **`《中华人民共和国学前教育法》`, the Preschool Education Law**, cited as the legal basis by every document
  above. **Unread.** `flk.npc.gov.cn` answers its own API query path with **552 bytes** of an empty
  `<div id="app">` — a client-rendered shell, the `gcc-sg.org` shape at a sixth address. **No piece may say
  what that law requires until a register serves its text.**
- **Any outcome.** Nothing here states how many kindergartens were accredited, refused, rectified or
  cancelled, how many rural campuses were closed, or what any fee is.
- **Any named person on this instrument.** It is signed by departments. The province's leadership page does
  name officials with post, rank and portfolio (`…/jgld/202611/t20261106_34097270.html`, 崔恒源 under index
  `430S00/2026-061720`) — **and quoting a name off that page to satisfy a standing condition is the
  condition defeated**, because the officials there are not parties to these documents.
- **Anything about any other province.** Of ten provincial doors knocked on 2026-11-29, **three answered**
  (Hunan, Shanghai, Jiangsu), three refused with a served status (Henan 403, Anhui 403, Gansu 412) and four
  were silent. Hunan is the provincial anchor **by elimination**, and a piece says so rather than letting
  the available register look like the chosen one.
