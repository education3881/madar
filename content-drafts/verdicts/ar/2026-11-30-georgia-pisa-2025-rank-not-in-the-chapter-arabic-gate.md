# Arabic Editor's gate — `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` · cell 5 · 2026-11-30

**APPROVED, with four repairs applied in-run and one note handed forward to cell 6.** Edition 06's ninth
piece. The Arabic edition is **composed**, not translated, and the two things this piece asked of the
Arabic that no earlier piece of this edition has asked are **gender** and **a third script**.

## A. The numeric channel: NO DRIFT, and here is how that was established

Every numeral in both bodies was extracted and counted, trailing punctuation stripped because Arabic ends a
clause with `،` and English with `,` and an unstripped compare reports that difference as drift.

**Result: 62 distinct numerals in the English body, 60 in the Arabic, and the only differences are
orthographic.** The three apparent gaps were each run down by hand:

| Apparent gap | What it is |
|---|---|
| `24` in EN, absent in AR | the Arabic spells it — **أربعٌ وعشرون مادّة** and **الموادُّ الأربعُ والعشرون** |
| `10` three times in EN, twice in AR | the third is *grade 10*, which the Arabic carries as **الصفّ العاشر** |
| `31` twice in EN, once in AR | the second is spelled — **الوزراءُ الواحدُ والثلاثون** |
| `2` in EN, absent in AR | *Chapter 2*, which the Arabic carries as **الفصلُ الثاني** |

**So every load-bearing figure is in both editions: 38 / 10 / 26, 422, 482, 413, −19.6, +0.6, 10 / −17 / 8,
55 / 29 / −27, 38 / 38 / 0, 597, 560, 541, 91, 267, 6,583, 98, 3,202, 6,252, 76, 252, 24, 389, 83, 31.**
Spelling a number in Arabic words is a composition choice this house already makes; dropping one is a
defect, and none is dropped.

## B. REPAIRS 1 to 4 — the Arabic reader was being handed English and told it mattered

**This is the gate's real finding.** The English edition quotes the minister in the ministry's own English,
which is correct. The Arabic edition **also** quoted him in English — a **forty-word block quote in Latin
script inside an Arabic body, carrying the piece's central claim, with no Arabic rendering anywhere.**

The brief had already settled the principle for a different script: *Georgian is quoted in Georgian, with
the Arabic rendering outside the quotation marks.* **The same obligation attaches to English and the
composition had not noticed**, because English in an Arabic body does not *look* foreign to a composer who
reads both. The house rule it breaks is not a style rule: **a hedge in a citation must appear in the
sentence that uses it**, and a hedge an Arabic reader cannot read has not appeared.

Four renderings added, each **outside** the quotation marks so the register's own words stay the register's:

1. the central claim — *حسَّن بلدُنا درجاتِه في المجالات الأساسيّة كلِّها، وبلغ أفضلَ نتائجِه في العَقد
   الماضي في الرياضيات والعلوم، وبذلك يحتلّ المركزَ الأوّلَ في الترتيب بين 91 بلدًا في العالم شاركت في
   الدراسة*;
2. **the hedge** — *إنجازاتٌ كهذه على المستوى الدوليّ مهمّةٌ جدًّا ومُفرحة، بالطبع، لكنّ نتائجَ بلدِنا لا
   تزال دون المتوسّط الدوليّ* — the repair that matters most, because the hedge is what keeps the piece fair;
3. and 4. the two clauses the two-clocks section turns on, glossed inline so the Arabic reader can see for
   themselves that one is about three years and the other about ten.

*An Arabic edition that quotes a claim in English and leaves its hedge in English has composed the
accusation and translated none of the defence.*

## C. Gender: the composition's own annotation caught the composition

The register supplies **no gendering token in either of its languages** — Georgian marks none on
`მინისტრი`, `დირექტორი` or `მოადგილე`, and the ministry's English edition carries **zero** occurrences of
`he`, `his`, `she`, `her` or `Mr`. The annotation says so.

**The first composition then contradicted it four times:** `بوصفها` on both centre officials, `تُسمّيه` on
the minister, and `القائلُ` as an epithet. Repaired at cell 4 and **re-swept here**: the five residual
`بوصفه` / `بوصفها` / `حضره` tokens refer to **the string `91`, a content-type and a presentation** — three
objects and no person. **No verb and no pronoun is predicated of any of the three people, in the body or in
the annotations.**

**The cheap exit was available and is named so nobody takes it later:** declare the Arabic masculine an
unmarked default and carry the limit in the annotation. That obeys #86 and #134 to the letter and spends
their whole purpose. **The grammatical cost of obeying them properly was one restructured sentence
(`والاسمُ في البيان` for *the speaker*) and two dashes.**

## D. Names and scripts

**Names are carried in the register's own Latin form with an Arabic transliteration beside it on first
mention**, per #28(a)'s bilingual-searchability reasoning: **Givi Mikanadze (غيفي ميكانادزه)**, then
`Tamar Memanishvili` and `Ekaterine Machitidze` in Latin beside their Georgian forms. **The two centre
officials take no Arabic transliteration and that is deliberate**, not an omission: #28(b) requires an
unconfirmable pronunciation to be rendered best-effort and marked `PROVISIONAL`, and Georgian consonant
clusters are not confirmable from served text. **Rather than ship two `PROVISIONAL` transliterations for
people who appear once each, the Arabic prints the register's own Georgian and Latin forms and
transliterates neither.** `غيفي ميكانادزه` IS marked **PROVISIONAL** here and is the one name the pre-ship
sweep owes a check.

**Georgian script appears in the Arabic body and in three of its five annotations.** The spans are quoted in
Georgian, glossed in Arabic outside the quotation marks.

## E. THE NOTE HANDED TO CELL 6 AND TO CELL 7, because this gate cannot test it

**`qa_arabic_shaping` and `qa_arabic_joining` have never been shown Georgian script in an Arabic body**, and
this gate cannot show them: both need a headless Chrome over `dist`, the pair is correctly still in
`content-drafts/drafts/` at cell 5, and a held piece is not built. **So the first moment either gate is
asked anything about this document is cell 7**, which is the same structural blindness the UAE flip named
from the other side.

**It is PRINTED here rather than guessed at.** Georgian is a unicase, non-joining script, so the expected
answer is that both gates are silent about it — but *an instrument's silence about a property it does not
extract is not evidence* (#163), and the inverse is just as true: **this desk's expectation that they will be
silent is not evidence that they will be.** Cell 7 reads their output rather than assuming it, and if
either reds, the Georgian spans move to the annotations alone and the body carries the Arabic rendering only.

**Also owed at cell 7 and unchanged: Georgia is not in `web/src/lib/i18n-geo.ts`**, which `qa_geo_fields`
requires.

## F. The five measures

| | |
|---|---|
| Title | **55**/100 — «المركزُ الأوّل الذي أعلنته جورجيا، والجدول الذي جاء منه» |
| Dek | **163**/200 |
| Body | ~1,344 words after the four renderings |
| Annotations | **5**, matching the English set **URL for URL and in the same order** |
| Pair fields | `date`, `country`, `region`, `level`, `type`, `edition`, `contains_composites` and `related` **all identical**, checked field by field |

**Cell 6 next — the Verifier — and it may not be taken by this run or by the drafter (2026-09-06).** The
Verifier inherits five hashed documents, every one of which this desk fetched today, and the chapter
capture reproduced to the byte. **The axis to be hardest on is the pair of negatives**: that the chapter
prints no ranking and no total, and that the centre has published nothing on this cycle. Both were proved
with controls that bite; **re-prove them independently rather than re-reading this file.**
