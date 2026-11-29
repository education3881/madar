# Recon — Edition 07 (China), the reachability half · read DIRECT 2026-11-29

**Status: EVERY DOOR THIS EDITION NEEDS IS OPEN, read direct from this runner with no archive in the loop —
and the register names its minister IN BOTH OF THIS PUBLICATION'S LANGUAGES, which no edition has ever
had.** This is the **reachability half** of the slate, written four days before the plan's Thursday
2026-12-04 deadline. The nine-candidate slate with two registers each is still owed; what is settled here
is that nothing on it will be blocked by a door, which is the half that could not be recovered on Thursday
if it went the other way.

**Why this, today.** Edition 07 opens Monday 2026-12-07. The plan's rule is *pick the candidate whose
sources are already open* and *a blocked source is a reason to swap, not to wait* — and both of those
require knowing which doors answer **before** the slate is drafted. Three of Edition 06's first nine
candidates were blocked on registers nobody had knocked on (`edu.gov.qa`, `moe.gov.jo`, `etec.gov.sa`), and
the edition recovered by giving a blocked candidate a geography on a Friday morning. That recovery cost a
run. This costs the tail of one.

## 1. The doors, measured

| Door | Result | Verdict |
|---|---|---|
| **`http://www.moe.gov.cn/`** (Ministry of Education) | **200, 101,983 bytes** | **OPEN, DIRECT, FIRST-PARTY** |
| `https://www.moe.gov.cn/` | **302 → `http://www.moe.gov.cn/`** | the register redirects HTTPS to HTTP, so **the http URL is the citable one**; a citation to the https form names a redirect |
| **`http://ar.moe.gov.cn/`** (Arabic edition) | **200, 21,636 bytes** | **OPEN — see §3, this is the finding** |
| `http://en.moe.gov.cn/` | 200, 21,280 bytes | open; five further editions exist (`ru`, `jp`, `de`, `fr`, `es`), all linked from every article |
| `http://www.moe.gov.cn/jyb_zzjg/moe_187/` (leadership) | **200, 19,025 bytes** | **OPEN, and it names seven serving officials in the present tense** |
| `http://www.moe.gov.cn/jyb_sjzl/` (education statistics) | **200, 30,390 bytes** | open |
| `http://www.moe.gov.cn/srcsite/A07/…/t20261110_1457795.html` (policy notice) | **200, 15,936 bytes** | **policy documents serve their own text**; dated 10 November 2026 |
| `http://www.moe.gov.cn/srcsite/` (bare index) | 200 with *"您访问的网址有误或页面不存在"* | **not a door** — the tree is addressed by document, not browsed from its root. Named so nobody re-tests it |
| `http://ar.moe.gov.cn/documents/reports/` | 200 with **98 bytes** | empty. #26's wall on the Arabic side |
| `https://www.gov.cn/` (State Council) | 200, 68,153 bytes | open |
| `https://www.stats.gov.cn/` (National Bureau of Statistics) | 200, 141,425 bytes | open |

**Charset is `utf-8` throughout**, declared in the document — no GB18030 decode to get wrong.

## 2. The shape of this register, which decides how it is cited

**Front pages are shells and article pages are whole.** `www.moe.gov.cn`'s front page is 101,983 bytes that
extract to **4,738 characters** of navigation, and the strings `PISA`, `学前教育`, `双减`, `人工智能`,
`乡村教师`, `免费` and `留守` occur **zero** times in it. An article page under `/jyb_xwfb/…/t2026MMDD_NNNNNNN.html`
extracts to **6,330 characters** with its body intact.

**So the method is the opposite of `eec.mn`'s** (2026-11-28), where the root carried every page's text
inside percent-encoded attributes and the pages were empty. Here the root carries nothing and the pages
carry everything. **Both are #26's wall; they are mirror images of it, and the only way to know which one a
register is, is to open both.** The door test's front-page keyword sweep would have reported this register
as empty, exactly as it did for Mongolia — *for the second time in two days, and for the opposite reason.*

**Citable units: the dated article and the dated policy document.** 390 hrefs on the front page, the
largest sections being `/jyb_xwfb/` (news, 38 links) and `/srcsite/` (policy, 7). Articles carry their date
in the path (`202611/t20261127_…`), so a citation is self-dating.

## 3. THE FINDING — the register authorises its minister's name in BOTH of Madār's languages

The Arabic edition at `ar.moe.gov.cn` is not a stub. It serves the ministry's own Arabic name —
**وزارة التربية والتعليم بجمهورية الصين الشعبية** — and its article pages serve their text (the ministers
page extracts to 1,406 characters). **It names the Minister of Education as هواي جينبنغ.**

The live Chinese leadership register names, in the present tense, **怀进鹏：教育部党组书记、部长** — Huai
Jinpeng, Party Group Secretary and Minister — alongside six serving deputies (王嘉毅, 熊四皓, 王承文,
杜江峰, 王光彦, 任友群).

**What that is worth, stated precisely, because it dissolves two standing problems rather than easing
them:**

- **#141 is satisfied by the owner on both sides.** The ministry prints its own name and its minister's
  name in Arabic itself, so this publication promotes no rendering the owner does not use — in either
  edition.
- **#101's forced rendering does not arise.** The Arabic composer is not obliged to transliterate a Latin
  name and the English composer is not obliged to invent an Arabic one. **Every previous piece in Edition
  06 had to make or decline that judgment**; Mongolia's register printed its institution's name in no
  language but Mongolian and #141 forbade an English form; Brunei's names stayed in the register's Latin
  orthography in both editions. **This is the first register in the pipeline that answers the name question
  itself, twice.**
- **#86 engages with a warrant**, as it did for Brunei, rather than being declined.

**AND THE SPLIT THAT MUST BE WRITTEN INTO THE BRIEF, NOT DISCOVERED AT CELL 6.** The Arabic page carrying
the name is dated **2021-08-20**. The live Chinese leadership page carries no date in its text. So **the
NAME is authorised by a dated 2021 Arabic page and the PRESENT-TENSE OFFICE is carried by the live Chinese
page** — two first-party registers, one claim each, and neither does the other's job. Mongolia's condition
was *met on the register and dated on the name*; this is the same shape with the halves swapped, and the
Editor's cell-1 ruling should say so in writing. **A claim of office rests on the live page; the Arabic
spelling rests on the dated one.**

## 4. Two candidates already anchored, from a register this operation has hashed seven times

The plan asks for nine. Two are settled here because the evidence was already on this desk — the OECD
Chapter 2 capture `20261104162528`, 2,426,000 bytes, sha256 `e5a429b0…a71`, reproduced to the digit today.

### Candidate A — **China sat PISA 2025 and the chapter cannot say whether it moved**

Counted from the capture, table by table, by this desk's own parser:

- **B-S-J-Z (China) appears in THREE of the chapter's fourteen tables: I.2.1, I.2.3 and I.2.4 — and in
  none of the other eleven.** All three are *level* tables — a mean score and a comparison group. Every
  table that reports a *change* excludes it.
- Its 2025 science mean is **597**, with subscales 595 and 600 — **the highest in the chapter.**
- **Macao (China) and Hong Kong (China) appear in TEN of the fourteen**, including every movement table.
- The cause is in I.2.6's and I.2.9's own notes: only systems comparable across the relevant cycles are
  shown. **China's four provinces did not sit PISA 2022**, so the three-year change cannot be computed and
  the decennial trend has too few cycles.

**And the two Chinese systems that DO have trends disagree with each other**, which is what stops this
being a piece about a missing row:

| | I.2.6 (2022→2025) | I.2.9 (decennial) |
|---|---|---|
| **Hong Kong (China)** | **−25 / −20 / −19, all three marked significant** | **−23 / −49 / −26, all three marked significant** |
| **Macao (China)** | −2 ns / −9 significant fall / −3 ns | **+10 significant rise** / −12 significant fall / +3 ns |

*(Significance read from the cell attributes per ruling #163, filed today; the method is in the chapter's
source index.)*

**This is Edition 06's own method pointed at Edition 07's subject** — the direct sibling of
`uzbekistan-pisa-2025-only-in-students` and `mongolia-pisa-2025-second-cycle`, except that the system with
no trend is the one at the top of the table. **Registers: the OECD chapter (in hand, hashed) plus
`moe.gov.cn` for whatever China's own ministry says about the result, which is the open question and is the
reason this is a candidate rather than a commission.**

### Candidate B — **the policy register, read for what it actually issues**

`/srcsite/` serves dated, numbered ministry notices in full text; the one opened today is *教育部办公厅
关于成立全国数据职业教育教学指导委员会（2026—2030年）的通知*, dated 10 November 2026 — **the bracketed years read from the document's own `<title>` and confirmed in its body, having been transcribed here first as 2024—2030 and corrected before this file was committed; a four-character span in a non-Latin script is exactly where a transcription slips, and the fix is to copy it rather than retype it** — a notice
establishing a national teaching advisory committee for data-related vocational education. **A notice is a
dated, first-party, checkable act**, which is the unit this publication is built on, and the tree is full
of them. The plan's listed angles — free preschool, double reduction years on, rural boarding schools, AI
guidance for schools, teacher pay, vocational routes — each want their own notice found here rather than a
news story about one.

**The scope rule is restated here because it binds every candidate:** report what the state and its
registers say, with named voices, and take no editorial posture on the political system
(`docs/10_geo_scope.md`; the plan's own Edition 07 note). The front page's most prominent links are
political study campaigns. **Those are not this publication's subject and the slate will not treat them as
one** — not because they are sensitive but because they are not about how children are taught.

## 5. What is still owed, named plainly

**Seven of the nine candidates, and both registers for each.** This run delivered the reachability half and
two anchored candidates. The remaining seven are owed by **Thursday 2026-12-04**, and between now and then
there are four content runs and four dailies. **Nothing on the list is blocked by a door**, which is what
this file was written to establish.

**One door NOT tested, and it is named so the gap is visible rather than assumed:** no **provincial**
education bureau was knocked on. The plan's angles include rural boarding schools and left-behind children,
which are provincial subjects, and a provincial register may behave nothing like the national one. That is
the first thing the next recon run should measure.
