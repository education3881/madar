# Cell 6 — Verifier · `2026-12-15-alwaleed-mustaqbal-four-totals`

**Edition 09, row 7. 5 of 8 → 6 of 8. PASS WITH ITEMS — SIX ITEMS, ALL SIX DISCHARGED, TWO REPAIRS APPLIED
IN-RUN IN BOTH EDITIONS, ONE ITEM TAKEN AND ONE DECLINED IN WRITING.**

Taken 2026-12-17 (Asia/Dubai) by the second content run of 2026-12-16 UTC — **a run that is none of cells
2's, 3's, 4's or 5's**, which is the 2026-09-06 independence this row has been holding cell 6 for. Cells 3
and 4 were one desk, so four desks were spent over five cells and **this is the only independent reading
this piece will get.** All six registers were re-fetched at this desk before anything below was written;
nothing here is quoted from the brief, the recon or an earlier cell.

**The six registers, re-read 2026-12-17 from this runner, no archive in the loop:**

| | HTTP | bytes |
|---|---|---|
| `/en/projects/…660-Yemeni-students` | 200 | 89,099 |
| `/ar/projects/…` (the Arabic twin) | 200 | 115,557 |
| `/en/news/Launching-Mustaqbal-III…` | 200 | 35,909 |
| `/en/news/From-Training-to-Entrepreneurship…` | 200 | 39,838 |
| `/ar/news/…مستقبل III…` | 200 | 40,912 |
| `/en/projects` (the listing) | 200 | 1,377,790 |

`robots.txt` **331 bytes**, naming **five** sitemaps, all five answering 200 at **8, 34, 50, 50 and 50**
`<loc>` elements, **every one with `urlset` as its root and not one a `sitemapindex`** — re-counted here,
not carried.

---

## Item 2 — re-derive 61 / 25 / 36 from `href` ATTRIBUTES. **DISCHARGED. THE PIECE IS CONFIRMED.**

Cell 3's loose extraction returned **62 and 37**, so this cell was told to do it properly. Done with
Python's own `html.parser`, collecting `href` attributes from `<a>` start tags — an instrument that shares
no step with a path-occurrence grep — then resolving each against the page's own base, keeping only
`/en/projects/…`, and normalising **percent-encoding and the register's own curly quotation marks** before
any set was compared.

| | derived here |
|---|---|
| `<a href>` attributes on `/en/projects` | **104** |
| of them under `/en/projects/` | **61** |
| **distinct** English project paths | **61** |
| English project paths in `sitemap-projects.xml` | **25** |
| on the page **and** in the sitemap | **25** |
| **in the sitemap and NOT on the page** | **0** |
| **on the page and in no sitemap of the five** | **36** |

**Every figure the piece prints is reproduced at a second desk by a second method.** The Mustaqbal project
page is linked by the listing and is in none of the five; both news items are in none of the five; the
string `ustaqbal` occurs **zero** times across all five sitemaps.

**AND THE PIECE'S ACCOUNT OF ITS OWN METHOD IS CONFIRMED THE HARD WAY.** This cell's FIRST run omitted the
normalisation and returned **5 and 41** — *exactly* the numbers the piece's own *What was counted* section
says the un-normalised comparison returns, and exactly the five it calls invented. So the paragraph warning
a reader about a trap was itself verified by falling into it. *A piece that writes down the wrong answer its
method avoids gives its verifier a control it would otherwise have had to invent.*

## Item 1 — the register calls PHASE III two years as well. **DISCHARGED: DECLINED, IN WRITING.**

Confirmed on the register: the Mustaqbal III item says, in its own prose, *The two-year project aims to
equip youth with practical and professional skills…*, and it is announcing the phase renewed **to 2027**.
The project page's own localisation records `2 Years` for the **2023-06-16 → 2025-07-24** project, and the
Arabic twin records the Arabic for two years over **2023-07-03 → 2025-07-06**.

**Declined, and the reason is not that it is uninteresting.** Two consecutive phases of one programme each
running about two years is **not a contradiction, not a defect and not a statement of the programme's
size**, which is what this piece is about. The only sentence that would make it land is one holding both
objects at once — the 2023–2025 project and Phase III — and **brief ruling 9 forbids exactly that
conflation**, which is why cell 3 left it. *It is recorded here so that a later run meets it as a decision
rather than as an omission.*

## Item 3 — read the Arabic project page as PROSE. **DISCHARGED, AND IT PRODUCED THE RUN'S ONE DEFECT.**

Read in full as served text: **3,664 characters** against the English page's **4,553**.

**The claim it was sent to test holds.** *The figures cross the language intact*: **660, 500, 303, 93, 202,
214, 186 and 119 are all present in both editions**, counted occurrence by occurrence.

**But the naive multiset comparison says otherwise, and separating the furniture is what rescues it.** Over
every numeral run on each page, the Arabic carries **4500**, **650** and a **10** the English does not, and
appears to carry a third `500`. All of them are in the page's
<em lang="ar">أخبار ومشاريع ذات صلة</em> rail — a related-projects strip about **housing in Yemen and
clinics in Iraq** — and the third `500` is **not an occurrence at all**: it is the substring inside
**4500**. *A figure-parity claim needs its population separated from its furniture before it is a claim —
the GCC row's lesson, met here on a second register and in a second language, with a substring match thrown
in for good measure.* **The body now says so**, in one clause, so a reader who runs the comparison meets the
rail where this cell met it.

### THE DEFECT: an enumeration of three against the piece's own four

The body said **What changes with the language is the dates, the verbs and the name.** The piece's own
earlier section — *The seventh statement, and it is not a number* — documents a **fourth**, and says so in
terms: the Arabic `Enrollment and Impact` sentence gives a **different reason**, and *what differs between
the two editions is not confined to the date fields.* **Two sentences of one piece contradicted each
other.**

Re-read on the register at this cell, both editions, in full:

- English: *…exceeding **initial projections** and underscoring **the growing demand for skills-based
  education in Yemen**. This milestone reflects the project's deep commitment to youth development and
  economic empowerment.*
- Arabic: <em lang="ar" dir="rtl">…وهو رقم يفوق **الأهداف الأولية للمشروع** ويعكس **التزام الشركاء الثلاثة**
  بتمكين الشباب اليمني وفتح آفاق جديدة لهم.</em>

So the Arabic differs on the reason, calls *hundreds* a number (<em lang="ar" dir="rtl">وهو رقم</em>), and
folds the English's second sentence into its first. **Repaired in both editions**: the sentence now reads
*the dates, the verbs, the name — and the reason, in the Enrollment and Impact sentence above*, which
points at the piece's own evidence instead of contradicting it.

***#57 / #70 inside one article: a list is an enumeration, and this one could not hold a member the piece
had already found two sections earlier.*** The cause is worth naming — the two sentences were written at
different cells about different registers, and **nothing in the eight-cell gate compares a piece against
itself.** Every editorial cell reads the piece against the REGISTERS; the only cell positioned to read it
against ITSELF is this one, and only because it reads the whole thing.

## Item 5 — the partner body's two Arabic names. **DISCHARGED: TAKEN, and it is sharper than recorded.**

Cell 5 recorded the pair and declined to build on it. Re-read here, **it is one sentence of the register's
own, and the second name sits inside a quotation attributed to that body's own director**:

<em lang="ar" dir="rtl">و افاد الدكتور عمرو عبد الله، مدير البرامج في منطقة الخلي بمؤسسة التعليم من اجل
التوظيف: "نحن في مؤسسة التدريب من أجل التوظيف نعتزّ بالشراكة المستمرة…"</em>

**Education for Employment in the attribution, Training for Employment in the quotation.** And the project
page supplies a **third** form, calling the same body
<em lang="ar" dir="rtl">مؤسسة التعليم من أجل التوظيف</em> in one place and
<em lang="ar" dir="rtl">برنامج التعليم من أجل التوظيف</em> — *a programme rather than a foundation* — in
another.

**Taken into both editions, in the section where that item's named people already stand**, because it is
this piece's own finding in its own register: *one thing stated several ways, and the register does not
reconcile them.* It is the same shape as the six numbers, the two start dates and the two titles per news
item — and it is the tightest instance, being inside a single sentence. **The body prints both names, says
this publication does not decide which is right, and says nothing in the piece rests on the difference.**
Both annotations moved with it: the clause reading *THAT IS RECORDED AND NOT BUILT ON* is now the record of
a cell-5 decision that cell 6 reversed, with the reversal dated.

## Item 6 — the `Accept`-header byte-length finding. **DISCHARGED: it is not in the piece.**

`accept` occurs **zero** times in the served body of either edition, counted. It stays a standing-queue
row, which is what cell 5 asked for.

## Item 4 — the three brief rulings. **DISCHARGED: CLEAN.**

Nothing in either body says why a page is absent from a sitemap, names any of the six as the programme's
size, or adds any two of them. The one sweep hit is the piece **refusing** the move in its own words —
*adding any two of them would be this desk deciding what the programme's size is* — which is the rule being
obeyed, not broken. **This cell added no figure to either edition**: over the whole diff, the lines added to
the two bodies carry **zero** digits, so cell 5's figure parity is untouched by these repairs rather than
re-asserted on trust.

---

## Verdict

**PASS. 6 of 8.** The piece's spine survives an independent re-derivation by a second method at a second
desk: six numbers in eight places on three pages, 61 project paths against 25 in the sitemap with 36
reachable by no index the register publishes, two start dates seventeen days apart inside both documents,
and the Arabic prose read in full for the first time.

**OWES CELLS 7 AND 8.** Cell 7 binds no desk, 2026-09-06 having been satisfied here. **THE FLAG MAY NOT
MOVE BEFORE 2026-12-21**, the edition's window.

**CELL 7 IS OWED THREE THINGS AND ONE IS A WARNING FROM THIS WEEK:** the still and card, the pair placed
held in both collections — **and the `--emit` halves of `qa_claim_registers` and `qa_citation_identity` run
against a FLAGS-FLIPPED SCRATCH TREE**, because both are scoped to the approved corpus and will red at the
flip otherwise. This row cites **eight registers and NOT ONE of them is cited by any approved piece in this corpus** —
derived at this cell by comparing its `url:` set against the `url:` set of every `approved: true` English
file — so that bill falls entirely on this row and will be the largest part of its cell 7. *Edition 09's row 6 met exactly this at its own cell 7 the same day and the
method is written up in its bill.* **And cell 7 must check the two editions' self-citations, if any, point
at their own language's route** — the same row's cell 7 found an Arabic edition citing an English URL
against a house rule settled three weeks ago, which no editorial cell had caught.
