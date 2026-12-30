# Arabic Editor's gate — `2026-12-30-syria-moed-eighteen-pages-one-timestamp`

**Cell 5. 2026-12-30 (Asia/Dubai), the SECOND CONTENT RUN of the Dubai day.**
**Verdict: PASS WITH ITEMS — two items, BOTH APPLIED IN RUN.**

**Independence, stated plainly:** cells 1 to 5 are one desk in one run. Cell 6 is the only independence this
piece will get, and the Editor's verdict already names its five checks.

---

## Test 1 — Source fidelity: **PASS**

**40 of 40 guillemet spans in the Arabic edition are literal in the register's fetched bytes**, re-tested at
this cell after every edit below, against the decoded payload and the raw HTML together.

**And this piece met the GCC quotation class by construction rather than by care, which is worth recording
because it is the first time this run has avoided it instead of repairing it.** The sibling row
(`qatar-moehe-english-pages-declared-arabic`) lost three spans at its cell 4 to a retyped vocalised word and
an inserted comma. Here **no span in either edition was ever retyped**: each was extracted programmatically
from the decoded payload at cell 2 and carried into the Arabic as bytes. *A span retyped from a screen is not
a quotation; the method that fixes that class is not reading more carefully, it is not typing.*

The one quotation hazard specific to this piece was also already closed upstream: the register writes its
loading labels as **two elements**, a `div` and a `p`, and the extraction chain's join occurs nowhere in the
document — so both editions quote them as two and neither quotes the joined form.

## Test 2 — Register fit: **FAIL, and the item is decided against this corpus's own usage rather than against taste**

### Item 1 · The calendar — the composition used the Levantine months and this publication's own Syria piece does not

The composition wrote «كانون الأوّل» three times, «تشرين الأوّل» once and «شباط» once. Measured over the
served Arabic corpus at this cell:

| form | files | occurrences |
|---|---|---|
| ديسمبر | **50** | **180** |
| كانون الأوّل | 16 | 92 |
| نوفمبر | 34 | 124 |
| فبراير | 18 | 62 |
| شباط | 2 | 5 |

Both calendars are in use here, so corpus frequency alone would be a weak argument. **The decisive evidence
is narrower and it is about this country:** `2026-07-07-syria-certificate-recognition`, the only piece this
publication has published on Syria, uses **ديسمبر، فبراير، نوفمبر** and not one Levantine month name. *A
reader moving between this publication's two Syria pieces would meet two calendars, and the second piece is
the one that should yield.*

**Checked before changing anything: none of the five occurrences sits inside a quoted register span**, so the
repair touches no quotation. Changed to ديسمبر ×3, أكتوبر ×1, فبراير ×1, with zero of the Levantine forms
remaining and the span assertion re-run at 40 of 40.

*The counter-argument was considered and rejected: the register's own content writes «تشرين الثاني», so the
Levantine calendar is the subject's. But this piece does not quote a month from the register, and adopting a
source's calendar in this publication's own prose is a decision about the publication's voice, not about
fidelity.*

### Vocabulary checked and KEPT, each against corpus usage

- **«خريطة الموقع»** — 5 files, 11 occurrences; «خارطة الموقع» **zero**. Kept, and the register itself writes
  this form, so house usage and source usage agree. *The sibling row had to change this exact word in
  thirty-two places twelve hours ago; this composition had it right from the first draft.*
- **«هذه المجلّة»** with shadda — 27 files against 9 for the unvocalised form. Kept.
- **«بصمة»** for a digest — 43 files, 266 occurrences. Kept.
- **«الزاحف» / «زاحف»** — 12 files between them. Kept.
- **«الحمولة»** (2 files) and **«قشرة»** (2 files) are thin but present, and both are the plain Arabic for what
  they name. Kept, with the thinness recorded rather than hidden.
- **«محرّكات البحث»** — the corpus holds **one** file using «محرّكات» and none using the unvocalised form, so
  this is near-first use. Kept: it is the standard Arabic, and the alternative would be a transliteration this
  corpus has no precedent for either.
- **Markup tokens kept in Latin** — `lastmod`, `script`, `div`, `p`, `meta`, `og:image`, `robots`,
  `changefreq`, `priority`, `urlset` — which is this corpus's settled practice for tokens a reader must be
  able to match against a document.

## Test 3 — Originally written, not translated: **FAIL, then PASS**

The composition was faithful and structurally parallel to the English, which is the failure mode this test
exists to catch: a piece can be composed in Arabic and still read as a well-made rendering if nothing in it
could only have been written in Arabic.

### Item 2 · A passage the English does not have, and could not carry

Added after «وهي ببساطةٍ ليست في الحقل الوحيد الذي بُني ليحملها»:

> وفي هذا السجلِّ بالذات يقرأ قارئُ العربيّة كلَّ شيءٍ بلغته: لافتةُ الانتظار بلغته، ومتنُ الوزارة بلغته،
> واسمُ الوزير بلغته. الغريبُ الوحيد في الصفحة حقلٌ لا لغةَ له أصلًا — رقمٌ يُقرأ بالآلة — وهو وحدَه الذي
> يقول ما لا يَصدُق.

**This is the one observation in the piece that is available only from the Arabic side.** The English edition
carries all forty-one of the same spans as foreign-script quotations inside English prose; an English reader
meets this register as a document in another language with a bad field in it. An Arabic reader meets it as a
document in their own language — the spinner, the corpus, the minister's name — **in which the only foreign
thing is the one field that has no language at all, and it is the only part that lies.** The English cannot
make that observation without first explaining that it is not making it about itself.

*And #101's forced rendering does not arise in either direction on this piece, because there is nothing to
render: the register is Arabic, so the Arabic edition quotes its source and the English edition quotes a
translation of nothing.*

## Test 4 — Arabic dignity: **PASS**

The Arabic carries the brief's tone condition at least as carefully as the English. It reports the ministry's
own week — «6 ملايين ليتر مازوت لتدفئة المدارس»، «استمرار تأهيل المدارس في ريف إدلب»، «النماذج الاسترشادية
للامتحانات العامة لدورة عام 2027.» — before it reports the defect, and it states in its own words that the
cause is not knowable from these bytes: «فأمرٌ لا تُعرَف إجابتُه من هذه البايتات، وهذه القطعةُ لا تُخمِّن».

**The one phrase examined for tone and kept is «الحقلُ صادقٌ دائمًا على أعدمِ وجهٍ ممكن».** It is pointed, and
it is a statement about a field rather than about the people who maintain it. *The test is whether the
sentence would be defensible read aloud to the ministry's own staff, and this one is: it says the field is
useless, not that they are.*

## Test 5 — Bilingual identity: **PASS**

- **Annotation address sets symmetric**: ten entries and ten distinct addresses in each edition, identical.
- **Figures cross-checked at nineteen key quantities**: eighteen present in both bodies, and the one
  asymmetry — 258 — is composed in the Arabic as «مئتان وثمانيةٌ وخمسون», a composition difference and not a
  figure, verified by reading the Arabic rather than by assuming it.
- Body lengths 1,995 words EN and 1,605 AR, which is this corpus's ordinary ratio for a piece whose
  annotation carries the measurement.

---

## What cell 6 owes on the Arabic specifically

1. **Compare the forty spans by CODEPOINT and not by eye.** Three of them carry no diacritics and would
   survive a careless re-typing; «عُيِّنت» on the sibling row did not.
2. **Confirm zero Levantine month forms remain** — the repair under item 1 was a blind replace across the
   whole file and its control is that «كانون» and «شباط» and «تشرين» now occur zero times outside quotations,
   which this cell measured and the Verifier should re-measure.
3. **Confirm the Arabic-only passage added under item 2 is still absent from the English**, because the
   obvious way to lose this test is for a later cell to back-translate it for parity.
