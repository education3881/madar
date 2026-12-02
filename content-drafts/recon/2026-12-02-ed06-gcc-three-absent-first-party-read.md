# Edition 06 recon — the three GCC states with no row in the PISA 2025 chapter, and what their own registers say they sit instead

**Read 2026-12-02 (Asia/Dubai) by the evening content run. Every figure and every quoted span below was
read in served text from this runner on this date.** The candidate was left behind by
`content-drafts/recon/2026-12-01-ed06-kurdistan-region-iraq-first-party-read.md`, which named it and
refused it in writing: *"an absence from a table cannot be reported without a register that says what
those three did instead, and no such register was read today."* **That is the blocker this file clears.**
Three registers were opened, three sitemaps parsed, and **1,046 pages fetched and read as text.**

## The doors

| URL | Answer | Verdict |
|---|---|---|
| `https://moe.gov.bh/` | 200, 438,604 bytes, `lang="ar-BH"` | **OPEN.** Bahrain's Ministry of Education, Arabic and English trees |
| `https://www.moe.edu.kw/` | 200, 242,905 bytes, `lang="ar"` | **OPEN.** Kuwait's Ministry of Education, Arabic only |
| `https://home.moe.gov.om/` | 200, 115,117 bytes, `lang="ar" dir="rtl"` | **OPEN.** Oman's Ministry of Education, Arabic and English trees |
| `https://www.moe.gov.om/` | 200, **77 bytes** | a `document.location.href` stub pointing at `home.moe.gov.om`; **the apex is not the register** |
| `https://www.bqa.gov.bh/` | 200, 86,037 bytes | open, and already the register of a shipped piece (`bahrain-bqa-five-cycles`) |
| `https://www.ncee.org.om/` | **000, no bytes** | does not resolve for this runner |

All fetches named a client. Nothing here needed it — unlike `gov.krd`, which answers a named client 200
and an unnamed one 403 — but the client was named anyway and the fact is recorded rather than assumed.

## The instrument, and why it is the sitemap and not the search box

**Bahrain's search endpoint cannot be cited as evidence of absence, and a control query is what caught
it.** `https://moe.gov.bh/en/search?q=` was asked four questions — `PISA`, `TIMSS`, `education` and the
nonsense string `zzqqxx` — and answered **200 at an identical 103,559 bytes to all four**. A second path,
`/en/search-results?q=`, answered **200 at an identical 103,558 bytes** to the same four. *The instrument
serves one page whatever it is asked,* which is `gov.krd`'s defect at a second register and **#163 for the
seventh time in eight days.** The nonsense query is the only reason this is a note and not a published
claim.

So the population is the **sitemap**, which is a bounded, declared and re-derivable set:

| Register | `sitemap.xml` | URLs declared | Fetched and read | Errors |
|---|---|---|---|---|
| Bahrain | 200, 25,551 bytes | **148** — 147 `/ar/`, 1 apex, **0 `/en/`** | **145** | 3 |
| Kuwait | 200, 6,539 bytes | **43** | **39** | 4 (all 404) |
| Oman | 200, 2,410,501 bytes | **15,726** | **862** (the whole `pages/` subset) | **0** |

**Three boundaries are declared rather than glossed, because each one bounds a claim below.**

1. **Bahrain's sitemap declares 147 Arabic URLs and NOT ONE English URL**, though a complete English tree
   is served and was read here. A crawler taking the register's own index would never see half of it.
2. **Three of Bahrain's 148 declared URLs are dead**: all three answer **302 to
   `https://moe.gov.bh/Error/Error`, which 302s to itself** until a client gives up (curl stops at 50).
   A register's own index carries three links to a redirect loop.
3. **Oman declares 15,726 URLs and only 862 were read — every `/ar/pages/` and `/en/pages/` URL, in
   full, with zero fetch errors.** The 14,864 not read are `topics` (12,568 + 1,895), `updates` (381) and
   singletons. **So no claim here is made about Oman's news archive**, and the piece may not make one.

**And the sharpest limit of all: Bahrain's own sitemap does not declare the page that carries this
finding.** The string `international-assessments` occurs **0 times** in the 148 URLs, while its sibling
`education-indicators` under the same parent **is** declared. That page was reached from the navigation,
not from the index. *A sitemap is a claim about a register, not the register* — so the absence recorded
below is scoped to **the 1,046 pages actually read**, and is never stated as a property of the registers.

## What the three registers name, and what they do not

**PISA is named on ZERO of the 1,046 pages read.** The OECD is named on **exactly 4**, and not one of the
four is about an assessment. The control strings behave as a control must: `الاختبارات الدولية`, which
sits in Bahrain's navigation, appears on **all 145** Bahraini pages, proving the fetch-and-extract read
every body; and `TIMSS` or `PIRLS` appears on **26 pages** across the three, proving the needle matching
discriminates.

| | pages read | naming **PISA** | naming **TIMSS** | naming **PIRLS** | naming **OECD** |
|---|---|---|---|---|---|
| Bahrain | 145 | **0** | 7 | 0 | **0** |
| Kuwait | 39 | **0** | 0 | 3 | 2 |
| Oman | 862 | **0** | 12 | 4 | 2 |

### Bahrain — a page titled *International Assessments*, and PISA is not on it

`https://moe.gov.bh/ar/international-assessments` and `.../en/international-assessments`, under **Data
and Statistics**, both 200, both stamped **`Content last updated: 08 December 2025` / `آخر تحديث للمحتوى:
08 ديسمبر 2025`**. Its heading is **`الاختبارات الدولية (TIMSS) و(PIRLS)`** / *International
Assessments: TIMSS and PIRLS*. Verbatim, English tree:

> "The Kingdom of Bahrain has been participating in the Trends in International Mathematics and Science
> Study (TIMSS) since 2003."

> "The Kingdom of Bahrain has also placed significant importance on its participation in the Progress in
> International Reading Literacy Study (PIRLS) since 2016."

> "In the TIMSS 2023 cycle, Bahraini Grade 4 students ranked second among Arab countries in science and
> third in mathematics. At the Grade 8 level, they ranked fourth in science and third in mathematics
> across the Arab region."

> "In the PIRLS 2021 cycle, Bahraini students demonstrated progress compared to the previous cycle. The
> Kingdom ranked third among Arab countries and 45th globally."

**THE TWO TREES AGREE AND THE FIRST READING THAT SAID OTHERWISE WAS WRONG.** The English splits the
content into four paragraphs and the Arabic carries the same content in two, so a first pass that counted
paragraphs read it as *two paragraphs only in the English* — **the Brunei finding, fabricated.** Checked
properly: the Arabic TIMSS paragraph runs **994 characters** and carries all four placings
(`المركز الثاني عربيًا` grade 4 science, `الثالث عربيًا` grade 4 mathematics, `الرابع عربيًا` grade 8
science, `المركز الثالث عربيًا` grade 8 mathematics), and the Arabic PIRLS paragraph runs **480
characters** and carries `المركز الثالث عربيًا، والمركز الخامس والأربعين عالميًا`. **Every placing
matches, both trees carry the same update date, and there is no language asymmetry on this page.** *A
paragraph count is not a content count, and this corpus has a piece built on a real asymmetry — which is
exactly why the fake one had to be killed by reading rather than by counting.*

**What IS asymmetric is the comparison group, inside one language.** Four TIMSS placings are given and
**all four are "among Arab countries" / "across the Arab region", with no global figure anywhere**;
PIRLS is given **both** a regional rank (third) **and** a global one (**45th**). The register reports a
world rank for reading and none for mathematics or science.

**And the TIMSS 2023 result is filed under *Recognitions and Awards*.** `https://moe.gov.bh/en/bahrain-students-achieve-top-arab-rankings-in-timss-2023-mathematics-and-science-assessments`,
200, breadcrumb **`Home About Recognitions and Awards`**, `Content last updated: 05 January 2026`,
crediting the **IEA** by name. Its siblings in that section are the ICESCO award, Microsoft Showcase
Schools, the My Digital Library initiative, Learning Resources Centers (Nabea) and the Sheikh Salem
Al-Ali Al-Sabah Informatics Award. **An international assessment result is classified by this register
as an award.**

**The Editor's standing condition is MET, in the present tense, on a reachable non-OECD register read
direct.** `https://moe.gov.bh/en/the-ministers-speech`, 200, `Content last updated: 28 August 2025`,
opens **`H. E. Dr. Mohamed Bin Mubarak Juma`** and signs off **`Dr. Mohamed bin Mubarak Juma   Minister
of Education   Higher Education Council Board of Trustees Chairman.`** He is named again, with his post,
in a news item declared in the sitemap: `the-bahrain-national-commission-for-education-science-and-culture-held-its-first-meeting-chaired-by-dr-mohammed-bin-mubarak-juma-minister-of-education`.
**Note the register spells him two ways — `Mohamed` in the speech and `Mohammed` in the news slug** — so
a piece quoting the name states which page it read it from.

Three sentences of that signed speech are load-bearing, because they are commitments to exactly the thing
the chapter's table does not record:

> "The Ministry of Education harnesses all means to develop school learning, improve outcomes, and
> enhance higher education to keep abreast of international academic trends."

> "The Kingdom of Bahrain highly values education and works diligently to keep pace with international
> trends and incorporate quality standards, thus setting an exemplary model to emulate in the region."

> "The Ministry will continue efforts to adopt and oversee policies and strategies conducive to education
> advancement and excellence and align with first-hand international practices and quality standards."

### Kuwait — the OECD is in the building, as the curriculum adviser

`https://www.moe.edu.kw/Pages/pirls`, 200, titled **`دراسة بيرلز الدولية ( PIRLS 2026 )`**. It describes
the **IEA** — `المنظمة الدولية لتقييم التحصيل التربوي (IEA)`, founded 1958 — and then states Kuwait's
own history, verbatim:

> «انضمت دولة الكويت إلى المنظمة الدولية لتقييم التحصيل التربوي (IEA) في عام 1995م، كأول دولة عربية
> تشارك في دراسة تيمز الدولية التي تقيّم تحصيل الطلبة في الرياضيات والعلوم. وفي عام 2001م، شاركت دولة
> الكويت أيضًا في دراسة بيرلز الدولية»

*Kuwait joined the IEA in 1995, as the first Arab country to take part in TIMSS, and joined PIRLS in
2001.* **The page's whole definition of `الدراسات الدولية` — the international studies — is the IEA's
studies.** PISA is not in it.

**And the assessment Kuwait is sitting this fortnight is PIRLS.** From
`https://www.moe.edu.kw/News/AllNews`, 200, dated in its own text **Monday 23 November 2026**:

> «انطلقت المرحلة الثانية من تطبيق دراسة «بيرلز» الدولية (PIRLS 2026)، صباح اليوم الاثنين الموافق 23
> نوفمبر 2026، في مدرسة مشرف الابتدائية للبنات، على أن تستمر أعمال التطبيق حتى 3 ديسمبر المقبل»

Second phase of PIRLS 2026 from **23 November to 3 December 2026** — **which is tomorrow** — at Mishref
Primary School for Girls, with a national sample the ministry gives as **نحو 5,620 طالبًا وطالبة**,
*about 5,620 students*. Named and posted: **`الوكيل المساعد للشؤون التعليمية المهندس حمد الحمد`**,
Assistant Undersecretary for Educational Affairs, Eng. Hamad Al-Hamad, who visited the school.

**THE FINDING'S OTHER HALF, AND IT IS DATED ELEVEN WEEKS AFTER PISA 2025 WAS PUBLISHED.** The same news
register, dated in its own text **Tuesday 24 November 2026**:

> «واصلت وزارة التربية تعاونها مع منظمة التعاون الاقتصادي والتنمية (OECD)، من خلال تنظيم ورشة عمل
> متخصصة لمراجعة المناهج الوطنية لمواد اللغة الإنجليزية والعلوم والرياضيات، وذلك صباح اليوم الثلاثاء
> الموافق 24 نوفمبر 2026، عبر الاتصال المرئي»

The ministry **continued its co-operation with the OECD** with a workshop, by video link, reviewing the
national curricula for **English, science and mathematics** — the three PISA domains — with OECD experts
presenting `نتائج مراجعة منهج الرياضيات` and `نتائج مراجعة منهج العلوم`, the results of their review of
the mathematics and science curricula. Named and posted: **`وكيل وزارة التربية الدكتور خالد الرشيد`**
(Undersecretary, Dr Khaled Al-Rashid) and **`المدير العام للإدارة العامة للتوجيه والبحوث والمناهج
الأستاذ محمد العتيبي`** (Director General of Guidance, Research and Curricula, Mr Mohammed Al-Otaibi).
The ministry calls it `امتداداً لمسار التعاون` — *an extension of the path of co-operation.*

**A TRAP, CAUGHT, AND IT IS THE REASON A KEYWORD SWEEP MUST READ ITS OWN HITS.** Kuwait's front page
carries `منصة تيمز` twice, and `تيمز` is the standard Arabic transliteration of **TIMSS**. It is not
TIMSS. The surrounding text reads `منصة تيمز — هذه الخدمة متاحة للطلبة والهيئة التعليمية`, a service
login listed between an e-library and a fingerprint attendance system: it is **Microsoft Teams**. *One
transliteration, two institutions — and a sweep that had counted the string would have reported Kuwait's
videoconferencing platform as an international assessment.* This is why the table above reports Kuwait at
**0** TIMSS pages.

### Oman — a Department of International Studies that enumerates three, all of them the IEA's

`https://home.moe.gov.om/ar/pages/17/show/522`, 200, headed **`قسم الدراسات الدولية`** — Department of
International Studies — and dated **24 سبتمبر 2012**. It enumerates what the ministry has taken part in,
verbatim and numbered in the register's own hand:

> «وقد شاركت الوزارة في الدراسات الدولية الآتية: 1. الدراسة الدولية في الرياضيات والعلوم للصفين الرابع
> والثامن TIMSS 2. الدراسة الدولية لقياس مهارات القراءة للصف الرابع PIRLS 3. الدراسة الدولية لقياس
> المهارات الحاسوبية والمعلوماتية للصف الثامن ICILS»

**Three studies, numbered 1, 2 and 3 — TIMSS, PIRLS and ICILS — and all three are the IEA's.** The
section offers each one a framework, a definition, released items and national reports. **An enumeration
is an enumeration (#57 / #70): this one cannot hold PISA, and the list is the ministry's own.**

The ministry's English statement at `https://home.moe.gov.om/en/pages/3/show/3`, 200, says the same in
prose:

> "It is also worth noting that the ministry participated last year in the TIMSS and PIRLS international
> studies in order to determine the levels of the students in math, science and Arabic language."

**And the only two mentions of the OECD in all 862 pages are a biography.**
`https://home.moe.gov.om/en/pages/55/show/211` and its Arabic twin `ar/pages/163/show/615` are a
conference speaker list; the OECD appears because Professor Barry McGaw "was Director for Education at
the Organization for Economic Co-operation and Development (OECD)" **before returning to Australia at the
end of 2005.** *In the whole static-page population of Oman's education ministry, the OECD is a line in
one man's CV about a job he left twenty-one years ago.*

## What this means, stated as the piece's spine

**The OECD is present in these three systems and absent as their examiner.** In Kuwait it is the
curriculum adviser, in a workshop dated **24 November 2026**; in Oman it is a former employer in a
speaker biography; in Bahrain, across 145 pages, it is not named at all. **What examines all three is the
IEA** — TIMSS in Bahrain since 2003 and in Kuwait since 1995, PIRLS in Bahrain since 2016, in Kuwait
since 2001 and **in a Kuwaiti girls' school until tomorrow**, and ICILS in Oman. Three registers of
wildly different scale — 148 declared URLs, 43, and 15,726 — reach the same enumeration independently.

## OWED BEFORE ANY DRAFTING, AND THE PIECE CANNOT BE WRITTEN WITHOUT IT

**The chapter side is NOT verified in this file.** The claim *Bahrain, Oman and Kuwait have no row
anywhere in the PISA 2025 performance chapter* is carried here from the 2026-12-01 Iraq recon, which
checked it against Table I.2.1's ninety-one rows **only**. The Iraq piece's own cell 6 then established
that **eleven of the chapter's fourteen tables carry a row per system** — so an absence must be checked
against **all eleven**, in both directions, before a sentence is written. **That is the next job, and
until it is done this candidate has a register and no finding.**

Also owed: nothing may be said about **why** any of the three does not sit PISA, because nothing read here
says. No register read today mentions PISA at all, so there is no first-party statement of a reason, and
the absence of a reason may not be narrated as a choice.

---

## THE CHAPTER SIDE, VERIFIED IN THE SAME RUN — the owed job above is DONE

`https://web.archive.org/web/20261104162528id_/https://www.oecd.org/en/publications/pisa-2025-results-volume-i_73451bc5-en/full-report/student-performance-in-pisa-2025_23e075c2.html`
fetched direct from this runner 2026-12-02. **The capture reproduces to the byte and to the hash:
2,426,000 bytes, sha256 `e5a429b011ff90e5676417dda3cf5358b2f72b940ee068fae3faa96a6f068a71`, 295,134
characters of extracted text, fourteen tables** — the same three figures the 2026-11-27, 11-30 and 12-01
desks recorded. *Three desks, three dates, one document.*

> **A THIRD BYTE COUNT FOR THE SAME CAPTURE, AND IT IS NOT A CONTRADICTION.** The `id_` route transferred
> **279,017 bytes** here, and the first read of this run mistook that for the document: 0 tables, 0
> occurrences of `I.2.1`, 0 of `Türkiye`. The route serves the **original stored response**, still
> `gzip`-encoded (`1f 8b 08 00`), and decompressing it yields exactly the 2,426,000 bytes and the
> `e5a429b0…` hash on record. So this capture now has **three** correct byte counts — 2,545,210 (archive
> wrapper), 2,426,000 (document) and 279,017 (wire) — *and the thing to declare is the one whose operand
> you name.* The 12-01 desk's rule holds and gains a clause: **hash what you will re-fetch the same way,
> AND decode before you count.** A 279,017-byte read that found no tables would have been reported as a
> dead capture.

### Eleven of fourteen tables carry a row per system — counted here, not carried

Derived by asking of each table whether any cell holds a known system name. **Eleven do: I.2.1, I.2.3,
I.2.4, I.2.6, I.2.7, I.2.8, I.2.9, I.2.10, I.2.11, I.2.12, I.2.13. Three do not: I.2.2 (proficiency
levels), I.2.5 (domains), I.2.14 (the chapter's own list of tables and figures).** This is the Iraq
piece's own eleven, reproduced independently at this desk from the same capture, and it means **no padded
denominator is available here either.**

### The three have a row in NONE of the eleven, and the controls prove the instrument

| System | rows among the eleven |
|---|---|
| Qatar | 10 |
| United Arab Emirates | 10 |
| Saudi Arabia | 10 |
| Jordan | 9 |
| Georgia | 10 |
| **Kurdistan Region (Iraq)** | **1** — I.2.1 only, reproducing the Iraq piece's headline at a second desk |
| **Bahrain** | **0** |
| **Oman** | **0** |
| **Kuwait** | **0** |

**So three of the six GCC states are in this chapter and three are not, and the split is exactly in
half** — Qatar, the United Arab Emirates and Saudi Arabia each in ten of the eleven; Bahrain, Oman and
Kuwait in none.

### The one thing a string search gets wrong here, and it is worth the piece saying so

**`Bahrain`, `Oman` and `Kuwait` each occur exactly FOUR times in the document, and not one occurrence is
in the chapter.** All twelve sit in the **oecd.org site-wide country picker**, which the page repeats four
times in its chrome and which lists every country the OECD keeps a page for — Bahrain between the Bahamas
and Bangladesh, Oman between Norway and Pakistan, Kuwait between Korea and Kyrgyzstan, in a run that also
carries Afghanistan, Yemen and Zimbabwe. By contrast the participating systems occur **29 to 35 times
each** (Qatar 35, Jordan 34, the United Arab Emirates 34, Georgia 32, Saudi Arabia 31, Morocco 29).

*A keyword sweep of this document would report that the chapter mentions Bahrain. The bytes say so and the
chapter does not* — **#163 at the other end of the week, and the eighth register in eight days to earn
it: an instrument's noise about a property it does not distinguish is no more evidence than its silence.*
The piece may therefore state the absence of a **row** and the absence of any **mention in the chapter**,
and must not state that the three strings are absent from the served document, because they are not.

### Still forbidden

Nothing read on either side says **why** any of the three does not sit PISA, and no register read today
names PISA at all. **The absence may not be narrated as a decision, a refusal or a plan.** The piece
reports what two sets of registers print and stops there.

---

## ADDENDUM, same run, after cell 5 — THE OMAN BOUND WAS NARROWED RATHER THAN LEFT WHERE IT WAS

The piece's largest declared limit is Oman's: **862 of 15,726 URLs read**, with the unread remainder named
as `topics` and `updates` items. That limit is honest but it is also the piece's only real exposure — if
PISA appears anywhere in those 14,864 pages, the Oman half weakens. **So the `updates` population was
swept in this same run rather than left for the gate.**

`grep -E "/(ar|en)/updates/"` over the sitemap's own URL list gives **379** addresses. All **379 fetched,
zero errors, and ZERO of the PISA family on any of them.** The control behaves: `TIMSS` appears on **two**
further pages, `ar/updates/22/show/1094` and `.../1093`, which neither the 862-page sweep nor the front
page had reached.

**So the read population now stands at:**

| Register | declared | read | naming PISA |
|---|---|---|---|
| Bahrain `moe.gov.bh` | 148 | 145 | **0** |
| Kuwait `moe.edu.kw` | 43 | 39 | **0** |
| Oman `home.moe.gov.om` | 15,726 | **1,241** (862 `pages` + 379 `updates`) | **0** |
| **Total** | | **1,425** | **0** |

**What is still unread is Oman's `topics` population alone — 14,463 items, 12,568 Arabic and 1,895
English — and it is the news archive.** The bound is therefore narrower *and* sharper than the one the
body currently states: not *pages only*, but *everything the sitemap declares except the news archive*.

**THIS IS HANDED TO CELL 6 AND THE BODY IS NOT EDITED HERE.** The EN and AR bodies say **862 of 15,726**
and that figure is true of the sweep they were written on; cell 6 owns their numbers, and a draft whose
counts are edited after its Arabic gate has approved them is a draft two desks have signed for different
text. **Cell 6 should re-run both sweeps from its own fetches and restate the bound as 1,241 of 15,726 if
it reproduces** — and the two extra TIMSS pages are a reminder worth carrying into that cell: *the 862-page
sweep missed two pages carrying the control string, so a sweep's silence is bounded by its population and
by nothing else.* **Ruling #163, inside the recon of the piece that quotes it.**
