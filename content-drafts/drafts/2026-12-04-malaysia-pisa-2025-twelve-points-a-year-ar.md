# AR composition, cell 4 — Edition 06, piece 16

**Slug** `2026-12-04-malaysia-pisa-2025-twelve-points-a-year` · **Composed** 2026-12-04 by the Arabic
Content Creator · **English** `content-drafts/drafts/2026-12-04-malaysia-pisa-2025-twelve-points-a-year.md`
· **Editor's verdict** `content-drafts/verdicts/2026-12-04-malaysia-pisa-2025-twelve-points-a-year.md`
(PASS, six repairs)

**Composed, not translated.** Three things an Arabic text translated from that English body would carry and
this one does not:

- **The opening is a pair, not a scene.** The English opens on a place in the document — *somewhere between
  a table and a figure* — and reaches the two numbers in its third sentence. The Arabic opens on **«رقمان
  عن ماليزيا … وبينهما نحو أربعين صفحة»**, naming both and the distance between them before anything else,
  because an Arabic reader of this publication meets a predicative contrast more naturally than a tour.
- **The science mean 419 stands alone as a sentence.** The English runs it into a transition — *Its science
  mean is 419. The two trend tables are where the piece is* — which is throat-clearing the Arabic does not
  need and does not have.
- **The ministers' paragraph carries the posts inside the Arabic grammar**, «وزيرةً للتربية» with the
  register's own `MENTERI PENDIDIKAN` beside it, rather than the English edition's appositive list.

## WHAT THIS CELL FOUND, AND THE FIRST ONE WOULD HAVE RED THE BUILD AT CELL 8

**1. `Malaysia` was NOT in `COUNTRY_AR` in `web/src/lib/i18n-geo.ts`.** Sixty countries in that map and
this was not one of them, while `Asia`, `assessment` and `learning outcomes` were all present. **One row
added — `Malaysia: 'ماليزيا'`.** *This is exactly the defect that red `qa_ar_language` on the Iraq flip at
cell 8, where nothing before cell 8 builds an Arabic page and the cost lands on the day's publication. The
Editor's verdict made checking it this cell's second priority and it was checked before a word was
composed. A controlled-vocabulary gap is a flip cost, and it is the one flip cost that is free to find and
expensive to meet.*

**2. THIS PIECE HAS NO ARABIC-ORIGIN REGISTER AT ALL, and that is a first for the edition.** Count of
guillemets in the Arabic body: **zero**, in both directions. Every quoted span in this edition is in Latin
script — seven English spans from the OECD chapter and seven Malay or Malay-register titles and names.
*The Lebanon row of one day ago carried NINE Arabic register spans and its Arabic edition was consequently
STRONGER than its English, quoting three documents the English had to render; #86's asymmetry ran in the
Arabic edition's favour, which the gate called rare enough to name. Here it runs the other way and all the
way: there is no document in this piece's apparatus that was written in Arabic.* **So the rule that
governs every quotation here is the Kurdistan and Lebanon ruling 2, applied without exception:
register text of foreign origin is rendered as Arabic prose OUTSIDE quotation marks, with the original
inside them where the sentence is load-bearing.** Checked: **not one quotation mark in this edition
encloses text this desk composed.**

**3. The Malay is quoted as Malay.** `Kajian Penandaarasan Antarabangsa PISA, TIMSS dan SEA-PLM`,
`Kad Laporan PISA 2025`, `Laporan Awal Pencapaian Malaysia dalam PISA 2025` and
`Iklan Kekosongan Jawatan Mentor TIMSS Dan PISA Gred DG44` appear in the register's own script, with the
Arabic gloss outside the italics. *The GCC row lost four marks one day earlier to the inverse — a desk
rendering of an English table label dressed as a quotation — and the Editor's verdict named this as cell
4's third priority.*

**4. The dek was COUNTED, not estimated: 196 of the schema's hard 200 code points.** *The Lebanon row's
Arabic dek stood at 204 of 200 and would have red the build, because a cell logged the field as examined
without counting it. Two runs in two days have now been told; this one counted it before writing it down,
and it was drafted at 210 and cut to 196.*

## TESTED, NOT ASSERTED

- **Quotation edges, 14 of 14.** Every Latin-script span in this edition — seven English chapter
  quotations and seven Malay titles and names — was matched against **the register as fetched today**, at
  **both edges**, not only for its words. Zero failures. *The edge class is two days old, has now appeared
  in three bodies across two languages, and the English draft of this very piece carried two instances of
  it at cell 2.*
- **Figure parity, 32 of 32 and nothing on either side.** Every figure in the Arabic body appears in the
  English and every figure in the English appears in the Arabic: **EN-only none, AR-only none.** The
  comparison used the only language-neutral boundary — a digit run not flanked by digits — and **not**
  `\w`, which treats the Arabic proclitic `و` as a word character and reported six false disagreements on
  the Lebanon row one day ago.
- **Length: 1,123 Arabic words against the English body's 1,343, a ratio of 0.836**, inside the corpus
  range and beside the Kurdistan row's 0.84.

**Owed to cell 5, the Arabic Editor's gate:** compare the two editions against **each other** rather than
each against the registers, which is the work this cell did not do. And read the one claim this cell is
least sure of: whether **«أحدُّ خلايا الجدول»** is the right superlative for *the steepest cell in the
table*, or whether an Arabic reader wants **«أشدُّ»** or a periphrasis.

**CELL 6 ANSWERED THAT QUESTION AND THE ANSWER WAS NOT ABOUT THE WORD.** The adjective was fine; the
**population** was wrong. «أشدُّ خلايا الجدول كلِّه هبوطًا» is false — the table's 216 figure cells
include Iceland's reading at −64 and the Netherlands' at −62, so the −62 is neither the steepest cell in
the table nor unique in it. Repaired to the **mathematics column**, first of seventy-two, in the body and
in the dek, with the two reading cells named in the body so the scope is stated rather than implied. *A
hand-off that flags its least-certain WORD can still carry a false SCOPE, because the doubt was about
rendering a claim whose truth nobody had re-derived.* See
`content-drafts/verdicts/2026-12-04-malaysia-pisa-2025-twelve-points-a-year-verification.md` §3.

**BINDING ON CELL 7, WHICH COMPOSES THIS EDITION'S `sources[]` (ruling #86, clause 2).** This edition
makes **two** gender determinations about real people and only one of them has a register behind it.
**DATUK SERI FADHLINA BINTI SIDEK** is rendered feminine — «وزيرتَها», «وزيرةً للتربية» — and that is read
from the register's own words, because the register prints **BINTI**, *daughter of*, inside the name as
published. **YB WONG KAH WOH is rendered masculine, «نائبًا», and the register carries no gendered element
for him at all**: `YB` (*Yang Berhormat*) is ungendered and the page's 2,464 characters hold no pronoun
and no gendered title. Arabic has no neutral agreement for «نائب» in this construction, so this edition
cannot abstain — which is exactly the case #86 clause 2 governs: **the determination is written down in
the annotation as this edition's own, with its date.** Cell 7 writes that line into the minister page's
source entry. It is **not** written anywhere today — not in this draft, not in the Arabic gate, not in
the hand-off — and it is a condition of the flip, not a preference. *#86 was earned by nineteen
determinations made by one edition alone, two of which were wrong and both of which had been read off how
the name sounds.*

---

---


title: "اثنتا عشرةَ نقطةً في السنة"
dek: "يُقدّر الفصلُ سنةَ الدراسةِ بنحو اثنتي عشرةَ نقطةً في رياضيّات ماليزيا، ثمّ يمنحها هبوطًا عشريًّا مقدارُه اثنتان وستّون، أشدَّ خلايا عمودِ الرياضيّات هبوطًا. ولا يَقسم إحداهما على الأخرى."
date: 2026-12-04
country: Malaysia
region: Asia
level: K-12
themes: [assessment, learning outcomes]
type: curated
edition: 6
related:
  - 2026-11-29-brunei-pisa-2025-paragraph-only-in-malay
  - 2026-11-28-mongolia-pisa-2025-second-cycle
  - 2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter
  - 2026-12-01-iraq-pisa-2025-one-table-of-fourteen
  - 2026-11-27-thailand-pisa-2025-fourth-list
  - 2026-11-26-pisa-2025-three-lists-of-risers
contains_composites: false
englishVersion: 2026-12-04-malaysia-pisa-2025-twelve-points-a-year
approved: false
---


## المتن

في فصلِ الأداء من نتائج PISA 2025 رقمان عن ماليزيا، كلاهما من إنتاج المنظّمة نفسها، وبينهما نحو أربعين
صفحة. الأوّل سعرُ صرفٍ: كم تساوي سنةُ دراسةٍ بالنقاط. والثاني هبوطٌ: كم فقدت رياضيّاتُ ماليزيا في عشر
سنوات. والفصلُ لا يضع أحدهما إلى جانب الآخر، ولا يَقسم الثاني على الأوّل، مع أنّه يُجري هذه القسمةَ
بعينها على جدولٍ آخر وبسعرٍ آخر.

ونُشر الفصلُ في 8 أيلول/سبتمبر 2026. والنسخةُ المحفوظةُ التي تُقرأ هنا عمرُها شهر، مؤرَّخةٌ في
4 تشرين الثاني/نوفمبر 2026، فالوثيقةُ كانت علنيّةً قبل ذلك التاريخ، وقُرئت في هذا المكتب في
4 كانون الأوّل/ديسمبر 2026. والرقمان متاحان لأيّ
قارئٍ طولَ هذا الشهر.

## سعرُ الصرف

يكتب الفصلُ أنّ المكسبَ التعلّميَّ السنويَّ لطالبٍ في الخامسة عشرة صالحٌ ليكون مرجعًا يُقاس به حجمُ
التغيّرات في درجات PISA عبر الزمن — بعبارته: *"can be used as a benchmark to assess the magnitude of PISA
score changes over time"*. ويذكر أنّ دراساتٍ سابقةً قدّرت ذلك المكسبَ بعشرين نقطة: *"estimated to amount
to 20 score points, on average across 30 countries and economies"*.

ثمّ يُضيّق. يقول إنّ المكاسبَ السنويّةَ تتباين تباينًا كبيرًا بين البلدان، وإنّ تقديراتِ أفّيزاتي
وجيفور (Avvisati and Givord) تفيد أنّ درجاتَ طلّابِ النمسا واسكتلندا وسنغافورة ترتفع بنحو ضعفَي سرعةِ
ارتفاعِها لدى طلّابِ البرازيل وماليزيا، *"which increase by about 12 points over a 12-month period"*.

أربعةُ قيودٍ تسافر مع هذه الاثنتي عشرة، وكلُّها أربعةٌ تهمّ: هي **نحو** اثنتي عشرة، وهي **في
الرياضيّات**، وهي **للبرازيل وماليزيا مجتمعتين**، وهي **قراءةُ الفصل لأفّيزاتي وجيفور** لا تقديرٌ جديد
من عنده. ثمّ يقول الفصلُ ما يفعله بهذا: *"Table I.2.7 reports these estimates for ten countries/economies"*
— يُدرج هذه التقديراتَ لعشرةِ بلدانٍ واقتصادات.

وماليزيا ليست واحدًا من العشرة. أمّا النمسا واسكتلندا فداخلتان.

## الجدولان

يضمّ الفصلُ أربعةَ عشرَ جدولًا مرقّمًا، أحدَ عشرَ منها يُفرد صفًّا لكلّ نظامٍ تعليميّ. ولماليزيا صفٌّ في
عشرةٍ منها، ويَسقط عنها واحدٌ فقط: **الجدول I.2.7** — جدولُ المكاسب التعلّميّة السنويّة، وهو الجدولُ
الذي منحها نثرُ الفصلِ مكسبًا سنويًّا.

متوسّطُها في العلوم **419**.

والجدول I.2.6 يقيس التغيّرَ بين 2022 و2025، وصفُّ ماليزيا فيه: **+3 في العلوم، +5 في القراءة، −11 في
الرياضيّات**. فهي في ثلاث سنواتٍ صاعدةٌ في مادّتين من ثلاث.

والجدول I.2.9 يقيس الاتّجاهَ العشريَّ منذ 2015، وبحاشيتِه هو: *"the average change, per 10-year period,
between PISA 2015 and PISA 2025, calculated by a linear regression"* — المتوسّطُ المحسوبُ بانحدارٍ خطّيّ.
وصفُّ ماليزيا فيه: **−28، −34، −62**.

وقد قرأت هذه المجلّةُ مدخلاتِ ذلك الجدول كلَّها: اثنان وسبعون مدخلًا، منها واحدٌ وسبعون نظامًا تعليميًّا
ومدخلٌ واحدٌ هو صفُّ المقارنة لمتوسّط الدول الخمس والثلاثين في المنظّمة. **و−62 الماليزيّةُ هي أشدُّ خلايا
عمودِ الرياضيّات في ذلك الجدول هبوطًا — الأولى بين الاثنين والسبعين، والـ−62 الوحيدةُ فيه.** تليها
النرويج بـ−54، وسلوفينيا بـ−52، وأيسلندا بـ−46، ثمّ ألمانيا وفنلندا بـ−45. وفي الجدول نفسه خليّتا قراءةٍ
أشدُّ هبوطًا منها — أيسلندا بـ−64 وهولندا بـ−62 — فالترتيبُ هنا داخل الرياضيّات، وهذا مقولٌ لا مُضمَر. وعلومُها −28 رابعةٌ بين الاثنين والسبعين، وقراءتُها −34 حاديةٌ وعشرون. وصفُّ
المقارنة في الجدول نفسه: −7، −27، −24.

فالرياضيّاتُ وحدَها هي المادّةُ الهابطةُ على ساعتَي التقرير كلتيهما — إحدى عشرةَ نقطةً في ثلاث سنوات،
واثنتان وستّون في عشر — وفي العشر تهبط في الرياضيّات هبوطًا لا تبلغه رياضيّاتُ الجدول في أيّ
موضعٍ آخر.

## الحسابُ الذي يجريه الفصل، والذي لا يجريه

الفصلُ غيرُ متحرّجٍ من هذه العمليّة. فتحت الجدول I.2.6 يكتب: *"In many cases, the drop observed over just
three years exceeded 20 score points, i.e. the yearly gain in test scores that is typically observed among
students around the age of 15"*، ثمّ يُفصّل معناها: *"15-year-olds in these countries in 2025 scored at or
below the level expected of 14-year-olds in 2022"*. تصير النقاطُ سنواتٍ، ويُجري التقريرُ التحويلَ بنفسه.

ولا يُجريه للجدول I.2.9. **واثنتان وستّون نقطةً، مقسومةً على الاثنتي عشرةَ نقطةً في السنة التي يمنحها
نثرُ الفصلِ نفسُه لرياضيّات ماليزيا، تساوي نحو خمس** — وهذه القسمةُ من هذه المجلّة لا من المنظّمة،
مُركَّبةٌ من رقمَين من أرقامها، وغيرُ مطبوعةٍ في التقرير في أيّ موضع. هي إيضاحٌ لمقدارٍ تحت مقياسٍ
منشور، لا قياسٌ لأيّ فوجٍ من الطلّاب، وترث قيودَ الاثنتي عشرةَ الأربعةَ كلَّها وقيدًا خامسًا: **الاتّجاهُ
العشريُّ المحسوبُ بانحدارٍ ليس الكمَّ نفسَه الذي يقيسه مكسبٌ سنويٌّ مقطعيّ**، وعلى القارئ أن يقرأ
الناتجَ رتبةَ مقدارٍ لا أكثرَ دقّةً من ذلك.

وبالسعر العامّ الذي يطبعه التقرير — عشرون نقطة — تصير الاثنتان والستّون نحو ثلاث. فالتقريرُ يقدّم
سعرَين، ويستخدم الأكبرَ على جدوله الثلاثيّ، ولا يستخدم أيًّا منهما على جدوله العشريّ.

## ما تنشره ماليزيا عن نفسها

الاستنتاجُ عن صمتِ تقريرٍ يستدعي سؤالًا بديهيًّا: أفَصامتٌ البلدُ أيضًا؟ والجوابُ هنا: لا.

لقسم البحوث في وزارة التربية الماليزيّة موضوعٌ خاصٌّ به، وعنوانُ الموضوع بالملايويّة
*Kajian Penandaarasan Antarabangsa PISA, TIMSS dan SEA-PLM* — دراساتُ المقارنةِ المرجعيّةِ الدوليّة،
والثلاثةُ مسمّاةٌ معًا. وتحته تُدرج الوزارةُ إحدى وعشرين وثيقةً، **خمسٌ منها من هذه الدورة**:
*Kad Laporan PISA 2025*، وهي بطاقةُ تقريرٍ عن PISA 2025؛ و*Laporan Awal Pencapaian Malaysia dalam PISA
2025*، وهو تقريرٌ أوّليٌّ عن إنجاز ماليزيا في PISA 2025؛ وثلاثُ وثائقِ *Prep Kit* لقرائيّات PISA 2025،
واحدةٌ في العلوم وواحدةٌ في الرياضيّات وواحدةٌ في القراءة. وتسعٌ من الإحدى والعشرين تُسمّي PISA في سنةٍ
ما، منها تقريران وطنيّان عن PISA 2022 وPISA 2018 وبطاقةُ تقريرٍ عن PISA 2022. والباقي لوحةُ بيانات،
وتقاريرُ SEA-PLM ومجاميعُ مفرداتها، وتحليلا مفرداتٍ من TIMSS 2019 و2023.

وهذه القائمةُ مُقدَّمةٌ كاملةً وقُرئت هنا كاملةً، وهو ما يستحقّ جملةً واحدةً لأنّه كاد لا يكون: فالصفحةُ
تُعرَض بجدولٍ يعمل في المتصفّح، يُظهر صفوفَه الأولى ويُبقي بقيّتها وراء نقرة، فمن عدّ المرسومَ عدّ سبعًا.

والعملُ مُوظَّفٌ أيضًا. ففي فهرس إعلانات الوزارة، بتاريخ 4 تشرين الأوّل/أكتوبر 2023، إعلانُ وظيفةٍ
عنوانُه *Iklan Kekosongan Jawatan Mentor TIMSS Dan PISA Gred DG44* — وظيفةُ مُوجِّهٍ لـTIMSS وPISA،
بالدرجة DG44، في شعبة تطوير المناهج.

**ولم تقرأ هذه المجلّةُ بطاقةَ التقرير.** فصفحتُها تُقدّم ملفَّ PDF حجمُه **151,047,121 بايت** — مئةٌ
وواحدٌ وخمسون ميغابايت لبطاقة تقرير — ولا يملك هذا المُشغِّلُ وسيلةً لاستخراج نصٍّ منه. فهل تُجري وثيقةُ
الوزارة نفسُها القسمةَ المذكورةَ أعلاه؟ لا يُعرف ذلك هنا، ولا يَظهر في هذه القطعةِ رقمٌ واحدٌ منها.
والسؤالُ متروكٌ مفتوحًا بدلًا من أن يُجاب جوابًا سيّئًا.

وأمرانِ آخرانِ قيسا ويَحسُن أن يعرفهما القارئ. فهرسُ البيانات الصحفيّة في الوزارة لا يحمل أيَّ ورودٍ
لـPISA ولا OECD ولا TIMSS في ثمانيةٍ وثلاثين ألفَ حرفٍ من نصٍّ مُقدَّم — وهذه عبارةٌ صحيحةٌ عن ذلك
الفهرس وعن لا شيءٍ غيره، لأنّ السجلَّ نفسَه يُسمّي PISA في أربعةِ مواضعَ أخرى تَستند إليها هذه القطعة.
وعنوانُ `moe.gov.my/sitemap.xml` لا يُجيب بخريطةِ موقع: يُجيب بإعادةِ توجيهٍ إلى صفحةِ الوزارةِ
الرئيسة، فمن ذهب يطلب صفحاتِ السجلِّ المُعلنةَ سُلِّم صفحتَها الأولى. والصفحاتُ التي قُرئت لهذه القطعة
وُصل إليها من قوائم السجلّ نفسه، وهي الحدُّ الوحيدُ الذي تَنحصر فيه أيُّ دعوى هنا.

وتُسمّي الوزارةُ وزيرتَها في صفحةٍ خاصّة: *DATUK SERI FADHLINA BINTI SIDEK*، وزيرةً للتربية
(*MENTERI PENDIDIKAN*)، ومعها *YB WONG KAH WOH* نائبًا، والمنصبان مطبوعان إلى جانب الاسمين. والصفحةُ لا
تحمل تاريخًا، فهذا ما قاله السجلُّ في 4 كانون الأوّل/ديسمبر 2026 لا دعوى عن أيّ يومٍ آخر.

## ما يحصل عليه القارئ

قارئُ الفصلِ وحدَه يتعلّم أنّ طلّابَ ماليزيا في الخامسة عشرة يكسبون نحو اثنتي عشرةَ نقطةً في السنة في
الرياضيّات، ويتعلّم، بعد أربعين صفحة، أنّ رياضيّاتَ ماليزيا هبطت اثنتين وستّين نقطةً في عشر سنوات.
العبارتان كلتاهما للمنظّمة. ولا واحدةَ منهما إلى جانب الأخرى، والتقريرُ لا يَقسم إحداهما على الأخرى، مع
أنّه يُجري هذه القسمةَ بعينها على جدولٍ آخر بسعرٍ آخر.

وقارئُ سجلِّ الوزارة يتعلّم أنّ ماليزيا تأخذ هذه الدراساتِ على قدرٍ من الجدّ يكفي لتسميتها في عنوان
قسم، ونشرِ بطاقةِ تقريرٍ خاصّةٍ بها عن هذه الدورة، والإعلانِ عن وظيفةٍ لتوجيه العمل.

أمّا هل تُخبر إحدى الوثيقتين قارئَها بما تَلزم عنه الوثيقتان مجتمعتين، فسؤالٌ تستطيع هذه القطعةُ أن
تطرحه ولا تستطيع أن تجيبه، لأنّ إحدى الوثيقتين طولُها مئةٌ وخمسون ميغابايت.
