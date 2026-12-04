# Edition 06 recon — the Palestinian Authority's gender gap, and the register that is not the one two prior runs named

**Run 2026-12-04 by the EVENING content run, which opened with this candidate as its first job.** That is
not a detail: `content-drafts/recon/2026-12-03-ed06-third-row-door-test.md`'s addendum of this morning
deferred candidate 1 with a written condition — *tone is not a review property here, it is a
COMMISSIONING property … candidate 1 is commissioned by a run that has it as its FIRST job.* This run is
that run, and the condition is met at minute eight rather than at minute fifty.

**Three things were established, and the second of them overturns the premise both prior runs worked from.**

---

## §1 The chapter capture, and a hash that is exact after all

`https://web.archive.org/web/20261104162528id_/https://www.oecd.org/en/publications/pisa-2025-results-volume-i_73451bc5-en/full-report/student-performance-in-pisa-2025_23e075c2.html`
— fetched direct from this runner 2026-12-04, **200**.

| | Value |
|---|---|
| bytes on the wire | **279,017** |
| sha256 of the wire bytes | `853dbfa3c30fccb69b122c344a627b534cb75eccca1ae48bcfee2e69b3ebc2e4` |
| bytes after `gunzip` | **2,426,000** |
| sha256 of the document | **`e5a429b011ff90e5676417dda3cf5358b2f72b940ee068fae3faa96a6f068a71`** |
| tables | **14** |

**The decompressed figure reproduces the 2026-11-27 recon's byte count AND its sha256 to the digit**, and
the 2026-12-01 Kurdistan recon's note — *a Wayback byte count is a property of the fetch and not of the
captured document … the 11-27 recon's own hash should not be treated as the chapter's identity* — is
**half right and now fully explained.** The variation is **transfer encoding, not the archive's wrapper**:
`curl` without `--compressed` against an `id_` path stores the original gzip stream, so the same document
hashes two ways depending on whether the operand is the wire or the document. **The chapter DOES have a
stable identity hash. It is `e5a429b0…f068a71`, over the decompressed bytes, and it has now held across
three readings and eight days.**

> **The rule this earns, and it was earned twice in one hour:** *a byte count is not a measurement until it
> says whether it counts the wire or the document.* The second instance is in §3 below — `mohe.ps`
> answered **93,880 bytes** on 12-03 and **15,003 bytes** on 12-04, a pair the 12-04 addendum recorded
> *as a pair rather than resolved*. It resolves: **15,003 is the wire and 94,062 is the document**, fetched
> within the same minute today. Nothing changed at that address at all.

*(First caught by the extraction returning **0 tables and 0 occurrences of `Palestinian`** on a 279,017-byte
file. A truncation and a compression look identical in a byte count and completely different in a parse —
#163 in the useful direction: the instrument's silence was the evidence that the instrument had been handed
the wrong thing.)*

## §2 THE DOOR NOBODY HAD OPENED: the chapter's own underlying-data workbook

**`https://stat.link/xgs41b` → 301 → `https://stat.link/files/73451bc5-en/xgs41b.xlsx`, http 200,
1,076,378 bytes, sha256 `745b87d5fade4c7502a6fe788ec8f50e67f2922e7caeda6d72a749bf758e196e`.** Read in
full with the standard library, no third-party dependency.

**`stat.link` answers this runner DIRECT.** `www.oecd.org` has refused this runner 403 since 2026-11-27 and
every OECD read of this edition has gone through the Internet Archive. This host is not that host.

**It is 51 sheets and it is the whole of Chapter 2's underlying data** — `TOC`, all fourteen numbered
tables, all twenty-three numbered figures, **ten online-only tables (`Table I.2.o1` to `I.2.o10`), three
online-only figures, and `About this file`.** The served HTML chapter carries the fourteen tables and
renders every figure as a **PNG**. So for nine consecutive pieces this operation has read a chapter whose
figures were pictures, and the numbers behind those pictures were one 301 away.

**And it dissolves #163 for the figures rather than easing it.** Ruling #163 was earned when a Verifier
found that significance is an inline `background-color` in eleven of the fourteen tables — a property a
text parser cannot see. Figure I.2.18's note says *"Statistically significant differences are shown in a
darker tone"*, and the figure is `image25.png`. **In the workbook the same distinction is a COLUMN HEADING
IN WORDS**: each of the three panels is a merged pair, `Significant` then `Non-significant`, and every
system's value sits in exactly one of the two. *A colour in a picture and a word in a header are the same
fact at two levels of readability, and only one of them is citable.*

### The sheet, decoded from its own merges

`xl/worksheets/sheet30.xml`, sheet name **`Figure I.2.18`**, 99 rows.

- Title: *Gender gap in science performance*; subtitle: *Score-point difference in mean science performance
  between boys and girls and between low- and high-performing boys and girls (10th and 90th percentiles)*.
- Source line: **OECD, PISA 2025 Database, Table I.B1.2c.1.**
- Ranking statement: *Countries and economies are ranked in descending order of the mean score-point
  difference in science related to gender (boys minus girls).*
- Merged header cells `B48:C48`, `D48:E48`, `F48:G48` carry **`10th percentile`**, **`Mean`**,
  **`90th percentile`**; within each pair the left column is **`Significant`** and the right
  **`Non-significant`**. Every data row populates exactly one column of each pair.
- **90 data rows: 89 education systems plus one `OECD average` row.** Descending order verified
  programmatically over all 90 (`all(v[i] >= v[i+1])` → true).

## §2b SIX of the chapter's own counts re-derived at this desk from the workbook, and all six land EXACTLY

This is the strongest sourcing control this edition has produced, and it is stronger than the GCC row's
because it is **six** independent statements and not one.

| The chapter's prose | Re-derived here | Match |
|---|---|---|
| *"girls performed slightly above boys in science by one score point on average across OECD countries"* | `OECD average` mean = **−1.2009**, significant | ✓ |
| *"boys outperformed girls in science in 17 countries and economies"* | mean > 0 and significant: **17** | ✓ |
| *"girls outperformed boys in another 35 countries or economies"* | mean < 0 and significant: **35** | ✓ |
| *"In 37 countries and economies, the mean difference … is not statistically significant"* | non-significant: **37** | ✓ |
| *"In seven countries/economies, the highest-performing girls outperformed the highest-performing boys"* | p90 < 0 and significant: **7** — Cambodia, Armenia, Kosovo, Jordan, Mongolia, Kurdistan Region (Iraq), Palestinian Authority | ✓ set and count |
| *"In the Kurdistan Region (Iraq) and the Palestinian Authority, they did so by more than 23 score points"* | the only two p90 beyond −23: KRI **−23.41**, PA **−34.61** | ✓ |
| *"In Croatia, Finland, the Palestinian Authority and Slovenia, the weakest-performing girls outperformed the weakest-performing boys by more than 30 score points"* | the only four p10 beyond −30 and significant: Croatia −31.29, Slovenia −37.25, Finland −32.17, PA −32.87 | ✓ set |
| *"in 54 out of the 89 countries/economies with available data"* | 90 rows − the `OECD average` row = **89** | ✓ denominator |

**17 + 35 + 37 = 89.** The three buckets exhaust the population with nothing left over.

## §2c The Palestinian Authority's own figures, as read

**Figure I.2.18 (science, boys minus girls, so a negative number is girls ahead):**

| | Value | Significant? | Rank of 89 |
|---|---|---|---|
| Mean | **−36.61** | **yes** | **1st — the widest gap in favour of girls of all 89** |
| 10th percentile | **−32.87** | **yes** | 2nd, behind Slovenia's −37.25 |
| 90th percentile | **−34.61** | **yes** | **1st of 89** |

- Second widest at the mean is the **Kurdistan Region (Iraq), −25.87**. PA's gap is **10.74 points wider,
  41.5% wider than the next system.**
- At the 90th percentile the second is again Kurdistan, **−23.41**; PA's is **11.19 points wider, 47.8%
  wider.**
- PA's mean gap is **30.5 times** the OECD average's −1.20.
- **The chapter's own eight-system list is in ascending order and this desk reproduced the ORDER, not only
  the membership:** North Macedonia −20.04, Jordan −20.09, Slovenia −21.02, Finland −22.16,
  Mongolia −23.48, Bulgaria −25.63, Kurdistan Region (Iraq) −25.87, Palestinian Authority −36.61.
  Monotone over all eight, in the chapter's own printed sequence.

**Mathematics, and this is the superlative of ONE — quoted verbatim from the served chapter:**

> *"In mathematics, boys outperformed girls on average mean scores (by 13 score points), as well as at both
> extremes of the performance distribution (Table I.B1.2c.3). Among the weakest-performing students, boys
> outperformed girls on average across OECD countries (by 3 score points) although in a majority of
> countries and economies there were no significant differences. The gender gap is much larger among the
> highest-performing students. At the upper end of the distribution, boys outperformed the
> highest-performing girls on average across OECD countries (by 24 score points) and in most
> countries/economies. **Only in the Palestinian Authority the gender gap is reversed.**"*

**The number behind that sentence is NOT available to this desk.** Its source is Table I.B1.2c.3, in
Annex B1, which is not this chapter and is not in this workbook. **A piece quotes the sentence, attributes
it, and states that the figure is in a table this publication has not read.** It does not estimate it.

**Reading, quoted verbatim:** *"The widest gaps in reading performance in favour of girls (45 score points
or more) were observed in Finland, Greece, Malta, Croatia, Bulgaria, Slovenia and the Palestinian Authority
(in ascending order)."* — last in an ascending list, as in science.

## §2d THE COUNTERWEIGHT, and no piece ships without it

The gap is wide because of where the boys are, not because the girls rose. From the chapter's own tables,
read at this desk:

| Table | What it says about the Palestinian Authority, 2022 to 2025 |
|---|---|
| **I.2.6** | science **−17**, reading **−6**, mathematics **−18** |
| **I.2.12** (by gender) | girls **−15**, boys **−17**, gender gap (boys − girls) **−2** |
| **I.2.8** | low performers **+7.7** points, top performers **0.0** |
| **I.2.13** (by gender) | low performers girls **+7.7**, boys **+6.6**; top performers girls **0.0**, boys **0.0** |
| **I.2.11** (by socio-economic quarter) | low performers disadvantaged **+2.9**, advantaged **+7.6**; top performers **0.0** and **0.0** |
| **I.2.10** | disadvantaged **−6**, advantaged **−12**, socio-economic gap **−5** |

**Both sexes fell. The gap moved two points. The share of top performers in science did not move at all —
`0.0` in five separate cells across three tables, overall, by sex and by socio-economic quarter.** And the
socio-economic gap narrowed by five points because the advantaged fell twice as far as the disadvantaged.

*A finding that is a wide lead inside a general fall is one sentence away from triumphalism and one
sentence away from condescension. The brief carries both fences.*

## §2e Where the Palestinian Authority sits in the chapter's structure

**Nine of the eleven tables that carry a row per education system**, absent from **I.2.7** (the ten-system
learning-gain table) and **I.2.9** (the decade). Its figures: **I.2.1 mean 359**, with six systems not
statistically different from it; **I.2.3** 359, subscales **355 / 360 / 359**; **I.2.4 computational problem
solving 393** — so it sat the computer-delivered domain and is not one of the six paper systems.

**What the chapter does NOT say, counted rather than asserted:** the strings `West Bank`, `Gaza`,
`territory` and `administered` occur **zero** times in it. The label *Palestinian Authority* occurs 26 times
— 18 in tables, 8 in prose — and **the chapter never states which schools or which territory the sample
covers, and never states when the assessment was taken.** All 26 occurrences are accounted for and **none
of them is a note about this system.** *That is a limit on the piece, scoped: it is a statement about this
chapter, not about Volume I, whose Annex A2 this desk has not read.*

---

## §3 THE REGISTER CORRECTION, and it is the consequential finding of this run

**`https://www.mohe.ps/` is the Ministry of Education and Higher Education IN GAZA, by its own address and
its own wording, and it is not the register of the system the OECD calls the Palestinian Authority.**

Read direct today: **200, 15,003 bytes on the wire, 94,062 bytes decompressed, 7,670 characters of
extracted text, 154 hrefs (119 distinct).**

Its own footer, quoted:

- `جميع الحقوق محفوظة © 2026 وزارة التربية والتعليم العالي - فلسطين`
- **`مدينة غزة، تل الهوا، الرمال الجنوبي، شارع بيروت، بجوار وزارة الأسرى`** — Gaza City, Tal al-Hawa,
  Rimal South, Beirut Street, next to the Ministry of Prisoners
- `+972-8-2641297 / 2641308` — **the 8 is Gaza**

Its directorates are **North Gaza, East Gaza, West Gaza, Central, Khan Younis, East Khan Younis, Rafah**,
and no others. Its higher-education links are Al-Aqsa University, the University College of Science and
Technology, Palestine Technical College – Deir al-Balah and Al-Aqsa Community College. Its own news items
say so in words: `بيان صادر عن وزارة التربية والتعليم العالي في قطاع غزة`, `وزارة التربية والتعليم العالي بغزة`,
`وزارة التربية والتعليم في غزة`.

> **Two artefacts of this operation called it *"Palestine's Ministry of Education and Higher Education"* and
> ranked it this edition's best remaining door.** The 12-03 door test measured its front page and the 12-04
> addendum walked its link set, and **neither asked which authority's register it is.** A piece built on
> that reading would have attributed one administration's register to another administration's assessment
> entry. **No gate of this operation could have caught it**: every citation instrument we own compares a
> quotation against the bytes at a URL, and the bytes at that URL are exactly what we would have quoted.
> *#57 pointed at an attribution: the question "whose register is this?" is answered by the register, and it
> is answered in the footer.*

**And `moe.edu.ps`, which the 12-03 door test called a `WALL, and a splash rather than a register — two
sector links and a copyright line`, is the right register's front door.** Re-tested today (#159):
**200, 4,743 wire / 14,315 stored, 260 characters.** The 260 characters are correct and the conclusion drawn
from them was not. **Those "two sector links" are the register:**

| Door | Answer | Reading |
|---|---|---|
| `https://www.moe.edu.ps/` | 200, 260 chars | the landing page. **Not empty — it holds the doors** |
| **`https://www.moe.edu.ps/homemoe`** | **200, 7,602 wire, 1,316 chars** | **THE REGISTER. Ramallah.** |
| `https://www.moe.edu.ps/about-moehe` | 200, 7,610 wire | the sector's about page |
| `https://www.moe.edu.ps/category/content/202265` | **200, 517 chars** | **the ministers, named** |
| `https://www.moe.edu.ps/c/30862` | **200, 1,916 chars** | **the dated item in §4** |
| `https://www.moe.edu.ps/category/content/1214` | 200, 7,794 wire | statistics and publications |
| `https://www.mohe.pna.ps/main` | **curl exit 28**, 0 bytes | timed out, 60 s, once |
| `https://www.moehe.gov.ps/`, `moehe.gov.ps`, `mohe.gov.ps` | **curl exit 28**, 0 bytes | timed out, 35 s each, re-tested today |
| `https://www.pcbs.gov.ps/` | **curl exit 60** | SSL chain this runner cannot verify. **More specific than the `000` recorded on 12-03, and a different failure** |

**`/homemoe` names its own location in its own contact block:** phone `2983200 2(00970)` — **the 2 is
Ramallah** — `info@moe.edu.ps`, and the address **`رام الله/الماصيون - قرب المجلس التشريعي`**, Ramallah /
Al-Masyoun, near the Legislative Council.

*The lesson is not "walk one more link". It is that **a front page's character count is a measurement of the
front page**, and this edition's own standing rule — *a register is a document, not a page*, written on
2026-11-27 when the OECD chapter turned out to be one link inside a page we had hashed three times — was
available to both prior runs and was applied to the wrong host.*

## §4 The Editor's standing condition, met on the correct register, and the why-now beside it

**The named human.** `https://www.moe.edu.ps/category/content/202265`, the ministry's own list of its
ministers, read direct today: **`د.أمجد برهم`** — Dr Amjad Barham — against the term **`2024- الآن`**,
*2024 – now*. Present tense, with the post, on the ministry's own register. The page lists every minister
back to `أ. ياسر عمرو 1994 - 1996`. *(One observation, recorded and NOT for the piece: of the eleven names
listed, `د. صبري صيدم` is the only one with no term printed beside it.)*

**The dated item, and it is two days old.** `https://www.moe.edu.ps/c/30862`, *`نشر بتاريخ: 02/12/2026`*,
last updated the same day at **18:37:38**, filed by `الإعلام التربوي`:

> The ministry announced **on Wednesday 2 December 2026** that its students won **four medals — one silver
> and three bronze — at the Fifth Arab Mathematics Olympiad**, organised by **ALECSO**
> (`المنظمة العربية للتربية والثقافة والعلوم`) in **Tunisia**, with **fifteen Arab states** taking part.
> The invitation came through the Palestinian National Commission for Education, Culture and Science, and
> the ministry's **General Directorate of Creativity and Excellence** (`الإدارة العامة للإبداع والتميز`)
> prepared **five students** representing Palestine, chosen after screening across the directorates and put
> through an intensive training programme with mathematics supervisors.

**The ministry names all four medallists and all four are `الطالبة` — the feminine form:**

| Medal | Student, as the register writes the name | Directorate |
|---|---|---|
| Silver | `الطالبة دينا عبد الله نيروخ` | `مديرية الخليل` — Hebron |
| Bronze | `الطالبة بتول عميد زكريا` | `مديرية نابلس` — Nablus |
| Bronze | `الطالبة لين أحمد العرعر` | `مديرية شمال الخليل` — North Hebron |
| Bronze | `الطالبة سما يوسف الشنطي` | `مديرية قلقيلية` — Qalqilya |

**The delegation was five and the register names four. It does not name the fifth student and does not
state that student's sex.** A piece says *four medals, four named girls, out of a delegation of five whose
fifth member the ministry does not name* — and goes no further, because the register goes no further.

**The register's other dated items this week**, read on the same page: 2026-12-04 a scouting launch,
2026-12-03 a memorandum of understanding with India on educational cooperation, 2026-11-30 a diabetes and
obesity awareness event, 2026-11-29 a specialised professional diploma in education, 2026-11-29 a meeting
with the International Labour Organization on supporting education recovery. **It also carries a standing
section `انتهاكات الاحتلال` — occupation violations, documentation — and a standing section
`التعليم الإلكتروني - غزة`.** *Both are recorded here so that no piece can describe this register as
untroubled, which it is not, and no piece can describe it as being about one subject, which it also is not.*

## §5 Tone, settled at commissioning, which is where the 12-04 addendum put it

**The indecency the 12-04 addendum identified was real and its cause was the wrong register.** That run
walked the Gaza ministry's front page, found four of five November items and one dated 2026-12-03 to be
reports of children and teachers killed, and concluded — correctly, for that register — that *a piece whose
finding is a table position resting on a register read cannot read THAT register and report what it does
not mention about an assessment.* **It then kept the candidate at rank 1 with a condition instead of
discarding it, and that judgment is what made today's piece possible.**

The register the PISA entry actually belongs to publishes, this week, a mathematics olympiad result with
four named students, an MoU with India, a professional diploma and an ILO meeting. **So the piece does not
need to decline an inference it was never going to be tempted into.** What it still must do, and the brief
binds it:

1. **Assert no cause.** The chapter explains nothing and neither does the ministry. The four medallists are
   not the PISA cohort, are not the same students, and are not evidence for the gap.
2. **Carry the fall.** §2d is not an appendix. The lead may not state the gap without the fall.
3. **Make no comparison this publication has not read.** No sentence about other Arab systems' gender gaps
   beyond Jordan's and the Kurdistan Region's, which are in the eight-system list and are already Madār
   pieces.
4. **Take no position on anything but schooling.** `docs/10_geo_scope.md`: eligibility is not in question,
   tone and sourcing rigour are.
5. **Keep §3 out of the body.** The two-ministry question is a sourcing fact, recorded here and corrected
   in the door test. A piece about a gender gap that detoured into which ministry is which would be a piece
   about something else, and this publication does not have the standing to write that one today.
