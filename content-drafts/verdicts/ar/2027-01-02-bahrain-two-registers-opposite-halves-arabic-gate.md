# Arabic Editor's gate — `2027-01-01-bahrain-two-registers-opposite-halves`

**Cell 5 of 8. Run: the DAILY run of 2027-01-02 (Asia/Dubai), opened 11:33:38Z = 15:33:38 +04.**
**Verdict: FAIL WITH ITEMS — TWO DEFECTS, BOTH IN BOTH EDITIONS, BOTH REPAIRED IN-RUN. Then APPROVE.**

This is the **third desk** on this row and the first that is neither the drafter nor the Editor: cells 1 and
2 were the 2027-01-01 second content run's, cells 3 and 4 were the 2027-01-02 **first content** run's, and
this is a different run from both. Cell 6 remains owed to a further run by the 2026-09-06 rule.

The ledger's hand-off said in writing that *figure parity is already asserted symmetrically and every quoted
span already tested against captured bytes, so cell 5's turns belong on REGISTER and on the two editions'
disagreements rather than on re-counting.* **This cell spent its turns there and found nothing in either
place — and then found two defects in a third place neither cell 3 nor cell 4 was pointed at: the two figures
in this piece that are DERIVED rather than read.** Both are in both bodies or both annotations. Neither is a
count over a register, which is why three cells of re-counting could not reach them.

---

## ITEM 1 — A DERIVED INTERVAL IS WRONG BY A MONTH, IN THE SENTENCE THAT IS ITS SECTION'S PUNCHLINE

Both bodies closed *One timestamp, four priorities* / «ختمٌ واحد، وأربعُ أولويّات» with:

> … and gave all 148 one reading of the clock, **fifteen months** before it was read.
> … وأعطى الـ148 كلَّها قراءةً واحدةً للساعة، **قبل خمسةَ عشرَ شهرًا** من قراءتِها.

**The interval is fourteen months and twenty-five days.** The `<lastmod>` string all 148 addresses carry is
`2025-10-07T14:02:11+00:00` and the reading is dated 1 January 2027. Fifteen months before 2027-01-01 is
**2025-10-01**, and the timestamp is 2025-10-07 — *later* than that, so the gap is **less** than fifteen
months, not more. Completed months: **14, plus 25 days**; 451 days, 14.82 months of 30.44.

*Every other figure in this piece is a count over a document this desk can fetch, and three cells have now
re-counted them. This one is an arithmetic over two dates, and the only instrument that reaches it is the
arithmetic.* It is the same family as the 2026-12-09 China still's inverted y-axis and the 2026-12-29 Dubai
Cares ratio: **a derivation is not correct until its units are, and a month is a unit** — and a rounded
interval printed as a completed one is the rounding presented as the count.

**REPAIRED IN BOTH EDITIONS** to the exact interval rather than to the completed count, because both operands
are published in the piece and a reader can do the subtraction:

> … and gave all 148 one reading of the clock, **fourteen months and twenty-five days** before it was read.
> … وأعطى الـ148 كلَّها قراءةً واحدةً للساعة، **قبل أربعةَ عشرَ شهرًا وخمسةٍ وعشرين يومًا** من قراءتِها.

Both figures are spelled out in words in both editions, so **no numeric token entered either body** and the
figure parity asserted below is the parity after the repair.

---

## ITEM 2 — A DIGEST LABELLED `sha256` IS THIRTY-TWO CHARACTERS LONG, AND THE PIECE'S OWN CONVENTION MARKS TRUNCATION TWICE AND BREAKS IT ONCE

Source entry 1, in both editions, carried the sitemap's identity as:

> `sha256 b60e58d01a7713e0c956b8cf368aee74`

**That is thirty-two hex characters. A sha256 digest is sixty-four.** Re-fetched at this desk today, the
document's true digest is
`b60e58d01a7713e0c956b8cf368aee7402e96f9713897cbd38b7623d0b5548d0` — so the published string is a **correct
prefix of the right digest, at exactly half its length, printed as though it were whole**, and at thirty-two
characters it reads precisely like a complete digest of a *different* algorithm. (The document's actual MD5
is `9e2ac10b98e6297628fbe577fd829193`, so a reader who resolved the ambiguity that way would find a
mismatch too.)

**What makes this a defect rather than a house style is that the same two annotations keep the opposite
convention twice, three sentences away.** Entry 5 prints the authority's two digests as
`0f72f4b74e7ddb47...` and `39cd61d338f8...` — **both explicitly elided**. So the piece does not lack a
truncation mark; it keeps one on the two digests that are obviously short and drops it on the one digest
long enough to pass.

And the entry's whole job is re-checkability: this digest is the evidence that two readings on two dates
returned **the same document**, which is the claim entry 1 rests its identity on. *A citation whose stated
method a third party cannot run is a citation that has named its method rather than supplied it* — the
2026-12-31 Kuwait cell-3 lesson, at one remove: there an entry named a reading it had not taken, here an
entry names a digest it has not printed. Standing-queue item 198 named this exact surface — *the digest
declared beside a citation has no instrument* — and this is the first time it has cost a served sentence.

**REPAIRED IN BOTH EDITIONS** by printing the digest whole rather than by adding an ellipsis, because the
elision is what made it unusable and the full string costs thirty-two characters.

---

## WHAT THE HAND-OFF SENT THIS CELL TO LOOK FOR, AND THE NEGATIVE RESULTS

**(a) The named class did not fire.** The ledger sent this cell after *a heading that asserts what the
paragraph beneath it declines* — the class the 2026-12-02 GCC gate found and the 2026-12-19 ADEK gate found
again. All six Arabic headings were read against the paragraph beneath them:

| Arabic heading | What it asserts | Established beneath it |
|---|---|---|
| «النسخةُ التي ليست في الفهرس» | an edition absent from the index | 0 of 148 addresses under `/en`, counted on the parsed element |
| «الجملةُ تحت المئتَين» | a sentence served under a 200 | the `404` text and the status line, both quoted |
| «ختمٌ واحد، وأربعُ أولويّات» | one stamp, four priorities | 148 `lastmod` at one distinct value; 1 + 66 + 72 + 9 = 148 priorities |
| «البابُ الأماميُّ هو النسخةُ العربيّة، والسجلُّ لا يقول ذلك» | the front door *is* the Arabic edition, and the markup is silent | `/` and `/ar` both `lang="ar-BH"` and identical after two token classes; zero `rel="canonical"`, zero `hreflang` |
| «الحكومةُ نفسُها، على بعدِ شارع» | figurative only, asserts nothing measurable | — |
| «ما يقوله سجلٌّ عن نفسِه» | figurative only, asserts nothing measurable | — |

**Zero headings overclaim.** The cause is structural and is worth writing down: *this piece's Arabic
headings are composed and its fences live in the paragraphs*, which is what the hand-off predicted, and the
two headings that could have overclaimed are the two that name no quantity at all.

**(b) The two editions do not disagree.** Every claim in the Arabic body was paired against its English
counterpart and every figure against both. **Figure parity holds symmetrically and boundary-free in both
scopes: body 27 tokens against 27, full document (annotation included) 71 against 71, zero EN-only and zero
AR-only in each** — asserted *after* the two repairs, not before. Six headings against six, five rails
against five in identical order, both themes inline, `englishVersion` / `arabicVersion` reciprocal.

**(c) Zero quotation defects, which is a change from the last three gates.** All **ten** guillemet spans
(eight in the Arabic annotation, two in the Arabic body) were tested against bytes captured at this desk
today, and all ten are present:

| Span | Where | Count at this desk |
|---|---|---|
| «وزارة التربية والتعليم \| مملكة البحرين» | both minister pages | 5 each |
| «انقر هنا للانتقال إلى النسخة الإنجليزية من هذه الصفحة» | `moe.gov.bh/ar` | 3 |
| «سعادة الدكتور محمد بن مبارك جمعة» | `moe.gov.bh/ar/the-ministers-speech` | 2 |
| «وزير التربية والتعليم» | same page | 1 |
| «الدكتور» · «وزير» | same page | present |
| «التبديل إلى English» | `bqa.gov.bh/ar/` | 4 |

**And the annotation's notation discipline is exactly right where it would have been easiest to get wrong:**
the two feminine forms the register does **not** print stand in code marks — `الدكتورة`, `وزيرة` — and not in
guillemets, because a guillemet in this publication means a register wrote the span. Both return **zero** at
this desk, counted in unescaped served text. *That distinction is the one the 2026-12-02 GCC gate and the
2026-12-31 Kuwait gate each had to repair; this composer made it unprompted.*

---

## TEST 3 — COMPOSED, NOT TRANSLATED, AND THE EVIDENCE IS GRAMMATICAL RATHER THAN STATISTICAL

The two editions could not be merged by substitution. Three constructions carry no English counterpart at
all: «وُجِد بأن سُئل عنه» for *it was found by asking for it*; the فاء المفاجأة in «أبدِل هذين ولا شيءَ سواهما،
**فإذا** الوثيقتان متطابقتان» where the English has a flat conditional; and «يجد عناءً في أن يُفرِّق بينهما»
for *would struggle to tell them apart*.

**The length gap was MEASURED rather than excused:** EN 1,610 words / 9,873 characters against AR 1,268
words / 8,906 characters, of which **828 are tashkeel marks**, so the Arabic body is 8,078 characters of
letter. **Word ratio 0.79, character ratio 0.82.** The word ratio is the morphology — Arabic attaches the
definite article, the conjunction and most prepositions to the next word — and the character ratio is the
honest one. **Every English section, table row, code block and closing note has its Arabic counterpart**,
checked claim by claim; nothing is dropped and nothing is added.

**ONE MODALITY NORMALISATION, EXPLICITLY NOT A DEFECT.** The closing Arabic read «سيجد عناءً» — the marked
future — where the English reads *would struggle*, a conditional. Both are statements about a generic reader
rather than about a dated event, so **#117 does not bite** and neither edition carried an editorial future.
It is normalised to the bare imperfect «يجد» so the two editions agree on modality, which is also the form
#117 clause 4 records as the one that stays true. **No figure and no claim moved.**

---

## THE REGISTERS, RE-FETCHED AT A THIRD DESK — AND WHAT THAT READING IS AND IS NOT

Every load-bearing figure was re-derived today from bytes fetched in this run, by a chain that shares no line
with cells 1 to 4, and **every one of them reproduced**:

- `moe.gov.bh/sitemap.xml` — **25,551 bytes**, sha256 as printed above, **148 `<loc>`, 148 `<lastmod>`, 148
  `<priority>`, zero `changefreq` anywhere in the file**; all 148 `lastmod` the single string
  `2025-10-07T14:02:11+00:00`; priorities `1.00`×1, `0.80`×66, `0.64`×72, `0.51`×9, summing to 148; **1 root,
  147 under `/ar`, 0 under `/en`**, counted on the parsed element with the namespace pinned.
- The minister's two pages — English rendering and post **twice each** on the English page, Arabic rendering
  **twice** and Arabic post **once** on the Arabic page, **and neither page carries the other's rendering at
  all**. `<html lang="ar-BH" dir="rtl">` and `<html lang="en-US" dir="ltr">` exactly as quoted. **The raw
  bytes of the Arabic page return ZERO for the minister's post and the unescaped served text returns one**,
  which is the annotation's own numeric-character-reference caveat reproduced.
- `moe.gov.bh/ar` — **zero `rel="canonical"`, zero `hreflang`, and exactly 22 distinct
  `javascript:void(NNNN)` integers.**
- `bqa.gov.bh` — `robots.txt` **200 at 250 bytes**, digest matching the elided `0f72f4b74e7ddb47…`, naming
  `Sitemap: https://www.bqa.gov.bh/sitemap_index.xml`; the index **200 at 4,089 bytes**, digest matching
  `39cd61d338f8…`, **29 child sitemaps, 29 `lastmod`, 20 distinct, oldest `2026-05-12T05:10:04+00:00`,
  newest `2026-12-31T10:50:20+00:00`**; the page sitemap **111 addresses, 55 under `/ar/`, 56 not, 111
  `lastmod`**; the Arabic edition `<html dir="rtl" lang="ar">` with `<link rel="canonical"
  href="https://www.bqa.gov.bh/ar/" />` and 2 `hreflang`.
- **The client-name refusal reproduced with its control, which is the reading that decides whether anybody
  else can re-check this piece at all.** `moe.gov.bh` answered **403 at 118 bytes** to a client naming itself
  `curl` and **200** to a client sending no user-agent name, on three addresses; `bqa.gov.bh` answered
  **200** to that same default client in the same minutes. *The refusal is a property of the ministry's edge
  and not of this runner.*

**WHAT THIS READING IS NOT, AND CELL 6 SHOULD NOT BE TOLD OTHERWISE.** Brief ruling 8 asks for one re-read
**on a different date**, and cell 3 already spent the whole of **2027-01-02** on it. These readings are a
**third desk on the second date**, not a third date — so **ruling 8's third reading is still owed and belongs
to cell 6 on 2027-01-03 or later**, and it should take the one thing no reading has taken: whether the
authority declares addresses that do not exist, as the ministry does, which the drafter named as unmeasured
and out of frame with no sentence implying either answer.

---

## THE MECHANICAL LIMBS

- **`dek` and `title` within cap at compose, counted here and not carried:** AR title **62 / 100**, AR dek
  **186 / 200**, code points with tashkeel at +1 each (828 marks in the body, so the counting convention is
  load-bearing on this piece). EN title 76 / 100, EN dek 191 / 200.
- **`named humans — gender read from register: 1 of 1`** — verified independently at this desk rather than
  accepted. The Arabic page prints «الدكتور» and «وزير»; the feminine forms it does not print,
  `الدكتورة` and `وزيرة`, return **zero each** in unescaped served text. **The English edition carries no
  pronoun and no gendered morpheme for him anywhere**, so the determination has exactly one channel and the
  Arabic register is it — #101's *forced answer* with the forcing running in the usual direction for once.
  Neither body carries a pronoun for him.
- **`acronyms expanded in the body: 0`** — vacuous in both editions. The Arabic body introduces no acronym;
  the authority is named in full in the Arabic annotation and referred to in the Arabic body as «هيئةُ جودةِ
  التعليمِ والتدريب».
- **Arabic-only figure: none.** Every AR figure is in the EN verified set, which the parity assertion above
  states symmetrically rather than in one direction.
- **Flip costs cleared in advance.** `qa_ar_language` vocabulary bill is **ZERO**, checked by line in
  `web/src/lib/i18n-geo.ts` and not recalled: `Bahrain: 'البحرين'` at line 46,
  `'government-led programs': 'برامج تقودها الحكومات'` at 159, `statistics: 'الإحصاءات'` at 166. Rails agree
  five for five in order. `themes:` inline in both, the corpus convention.

---

## VERDICT

**APPROVE for the Verifier**, both repairs applied in both editions in this cell's own commit, figure parity
re-asserted after them, and the drafts otherwise unchanged.

**The one thing to carry out of this cell:** the hand-off was right about where the re-counting had already
been done and therefore right to send this cell elsewhere — **and the two defects were in neither place it
named.** They were in the two figures this piece **derives** rather than reads: an interval between two dates
and a digest of a document. *Three cells re-counted a register four ways and a fifth cell found that the
piece's only two non-counts were both wrong.* A gate pointed at the registers cannot see an arithmetic, and
a piece whose every other figure is a count is exactly the piece where nobody thinks to check one.
