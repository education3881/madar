# AR composition, cell 4 — Edition 07, piece 1

**Slug** `2026-12-05-hong-kong-enrolment-one-level-crosses` · **Composed** 2026-12-05 by the Arabic
Content Creator · **English** `content-drafts/drafts/2026-12-05-hong-kong-enrolment-one-level-crosses.md`
· **Editor's verdict** `content-drafts/verdicts/2026-12-05-hong-kong-enrolment-one-level-crosses-editor.md`
(PASS, four repairs applied in-run, one of them a schema breach)

**THE DEK WAS MEASURED AND NOT READ, WHICH IS THE ONE THING CELL 3 HANDED THIS CELL IN WRITING.** The
English dek broke `z.string().max(200)` at 227 code points and was repaired to 188. **The first Arabic
dek this cell wrote came out at 198** — inside the schema by two characters, which is not a margin — and
**the second at 197 and the third at 201.** The one that ships is **172**. *Arabic carries its length
differently from English: the same two counts and the same two clauses cost more in code points here
because the vocalisation marks are code points too, and a composer who matches the English dek's shape
will land near the ceiling every time.* The rule this cell adds for the next Arabic composition: **write
the dek, print `len()`, and aim at 180, not at 200.**

**Composed, not translated.** Five things an Arabic text translated from that English body would carry and
this one does not:

- **THE TWO TABLES ARE GONE AND BOTH ARE PROSE.** Three of this corpus's sixty-three Arabic articles use
  a markdown table and sixty do not. The English edition's fourteen-row table of pairs becomes **one
  sentence that names only the four values the body argues from** — the widest gap, the narrowest, the
  current year and the direction of the last five — with the other ten pairs carried in the source
  annotation where they belong. *A table is a layout, and the Arabic side of this publication has a
  different one. A reader who wants all fourteen pairs is told, in the body, that the annotation holds
  them.*
- **The opening is the FILE, not the finding.** The English opens on a named spreadsheet and lets the
  partition arrive in the third paragraph. The Arabic opens on **what the file does not contain** — no
  commentary, no target, no sentence about any of its own numbers — because this edition's reader meets a
  register's silence as the subject rather than as an aside, and because the piece's last paragraph is
  about exactly that silence. *The English discovers the silence; the Arabic begins inside it.*
- **«الفتيات» و«الفتيان» carry the partition without a gloss.** The English must say *male figure* and
  *female figure* because the register's column headings are `Male` and `Female` and an English sentence
  has no other way to carry them. The Arabic has a dual that English does not, so the sentence that in
  English needs two nouns and a comparative needs one verb here. **The register's own two headings are
  quoted in English where they are quoted at all**, because that is what the file prints.
- **The two clocks are stated as a question the file answers and then declines to use.** The English says
  *that is worth knowing beside the crossing. It is not offered here as its cause.* The Arabic puts the
  refusal **in the same sentence as the fact**, before the reader has had a paragraph in which to make the
  join — the same construction this desk used on the Palestine row one day earlier, and for the same
  reason.
- **«لا يُقسَّم» for `N.A.`** The English must explain that the register publishes a total and prints
  *"Not available."* in both sex cells. The Arabic has a single verb for a number that is served and not
  divided, so the three-year bound is one clause rather than three sentences — and the file's own
  definition is still quoted in English, verbatim, because that is the text it serves.

## The quotation test, run rather than asserted — AND IT FOUND ONE CHARACTER IN BOTH EDITIONS

**Every Latin-bearing guillemet span in this file was matched against the served bytes of the register it
is attributed to before this cell closed**, both workbooks re-fetched today and both digests re-confirmed
against the ones the annotations declare (`3f750abc…` and `a196f838…`), the shorter one **byte-identical
to the 12-04 reading for the second day running**. The Arabic renderings that follow each span sit
**outside** the quotation marks, because a quotation mark around text no register wrote is the defect
class the GCC row met five times on 2026-12-02 and the Kurdistan row met one day before that.

**The result: 47 Latin-bearing spans, 46 byte-exact, 1 reproducible only after folding whitespace.** The
English edition's own thirteen double-quoted spans were put through the same instrument: **12 exact, 1
folded.**

**AND THE FOLD WAS TWO DIFFERENT THINGS, WHICH IS WHY THE INSTRUMENT HAD TO DISTINGUISH THEM.** Its first
reading reported **six** misses and every one was the instrument's own: stripping the workbook's rich-text
tags with a SPACE as separator inserted a space inside `Student Enrolment(1) by Level of Education and
Sex`, whose `(1)` is a separate run. *An extractor that separates runs cannot match a string that spans
them, and it reports the register as not containing its own title.* Stripped with no separator, four of
the six reproduce exactly. The two that remained are real, and they are not the same defect:

1. **`please click`+U+00A0+`here.`** The shorter workbook separates the last two words of its row 29 with
   a **NON-BREAKING SPACE**, and both editions had written a normal space. **U+00A0 is a character the
   register wrote and it survives HTML rendering**, so this one is fixable and is **FIXED, in both
   editions, in the body and in the annotation** — four substitutions, re-tested, both editions now exact.
   *This is a one-character quotation defect in a body cell 3 had already passed, and the only instrument
   that could ever have seen it is one that compares bytes rather than reads words.*
2. **The double space in `…respective years.  The beginning…`** The register separates those sentences
   with TWO spaces, and **no HTML body can reproduce that**: the renderer collapses runs of whitespace by
   specification, so even a source file carrying both spaces serves one. **It is declared here rather than
   chased**, because the repair does not exist — *a quotation discipline has a floor set by the medium, and
   naming the floor is the only honest thing to do with it.* The annotation carries the register's own two
   spaces in its source text; the body carries one, in both editions, as every HTML quotation of that
   sentence must.

---
title: "مستوًى واحدٌ تسبِقُ فيه الفتياتُ الفتيان"
dek: "قيودُ الطلبة في هونغ كونغ، سبعةَ عشرَ عامًا بحسب المستوى والجنس. في مستويات المدرسة الثلاثة يسبِقُ الفتيانُ في الأزواج الـ51 كلِّها، وبعدها تسبِقُ الفتياتُ في الـ14 كلِّها."
date: 2026-12-05
country: Hong Kong (China)
region: Asia
level: K-12
themes: [female education, enrolment, statistics]
type: curated
edition: 7
related:
  - 2026-12-02-gcc-three-ministries-none-of-eleven-tables
  - 2026-11-27-thailand-pisa-2025-fourth-list
  - 2026-11-26-pisa-2025-three-lists-of-risers
  - 2026-07-16-australia-naplan-reset
  - 2026-07-07-chile-simce-return
  - 2026-05-28-ghana-cbe-curriculum
contains_composites: false
englishVersion: 2026-12-05-hong-kong-enrolment-one-level-crosses
sources:
  - title: "هونغ كونغ، المنطقة الإداريّة الخاصّة — هيئةُ التعليم (Education Bureau)، مصنَّفُ بياناتها «Student Enrolment(1) by Level of Education and Sex» — قيودُ الطلبة بحسب مستوى التعليم والجنس. قُرئ في نصِّه المنشور في 2026-12-05 من هذا المشغِّل مباشرةً بلا أرشيفٍ في الطريق. http 200، 15,311 بايت، بصمةُ البايت sha256 3f750abc68ff91b5c72709aaff31b73da8e3beb74b0119b353755fc08fac061f. مصنَّفٌ بصيغة Office Open XML من اثنتي عشرة مادّةً مضغوطة، وفيه ورقةُ عملٍ واحدة اسمُها «English version» و67 سلسلةً نصّيّةً مشتركة، قُرئ كاملًا على هذا المكتب بمكتبة بايثون القياسيّة وحدها دون أيّ تابعٍ خارجيّ، خليّةً خليّةً من نصِّ الورقة الخامّ. خليّةُ عنوانه تقول «Student Enrolment(1) by Level of Education and Sex» وخليّةُ وحدته تقول «Thousands» — بالآلاف. يحمل سبعةَ عشرَ عامًا دراسيًّا، من 2009/10 إلى 2025/26، وأربعةَ مستوياتٍ تعليميّة، وثلاثةَ صفوفٍ لكلِّ عام بعناوين «Male» و«Female» و«Total». دعوى الحضور في هذه المادّة عُدَّت على صفوفه كلِّها ولم تُعاين بالمعاينة: في ما قبل المدرسة والابتدائيّ والثانويّ تفوق خليّةُ الذكور خليّةَ الإناث في الأزواج الواحد والخمسين جميعًا، بلا استثناءٍ في أيٍّ من الاتّجاهين؛ وفي ما بعد المدرسة تفوق خليّةُ الإناث خليّةَ الذكور في الأعوام الأربعةَ عشرَ التي تحمل الاثنتين، بلا استثناءٍ كذلك. صفوفُ ما بعد المدرسة، مُقتبسةً كخلايا: 2012/13 161.9 و170.6؛ 2013/14 160.9 و173.2؛ 2014/15 160.5 و172.3؛ 2015/16 161.0 و170.7؛ 2016/17 159.7 و166.7؛ 2017/18 157.0 و163.4؛ 2018/19 154.0 و159.8؛ 2019/20 153.1 و159.5؛ 2020/21 150.9 و154.3؛ 2021/22 149.6 و153.6؛ 2022/23 148.5 و153.2*؛ 2023/24 151.5* و157.5*؛ 2024/25 161.1 و169.1؛ 2025/26 172.7# و181.9#. الفوارقُ الأربعةُ التي يذكرها المتنُ هي عمليّاتُ طرحٍ يُجريها هذا المنبر على تلك الأزواج المنشورة، وهي موسومةٌ في المتن بأنّها فوارق هذا المنبر لا أرقامٌ تطبعها الهيئة؛ فالهيئةُ لا تطبع فارقًا في أيّ موضع. والأعوامُ الثلاثةُ التي يمتنع الملفُّ عن قسمتها: 2009/10 و2010/11 و2011/12 تعطي مجاميعَ ما بعد المدرسة 296.2 و306.5 و296.1 وتطبع «N.A.» في خليّتي الجنسين، وحواشيه تعرّف هذه العلامة بأنّها «Not available.» — غيرُ متوفّر. فحدُّ الأربعةَ عشرَ عامًا تصريحُ الملفِّ نفسِه لا صمتٌ وجده مسحٌ (الحكم #163). وعامُ الحدِّ هو أيضًا أكبرُ حركةٍ في ذلك الصفِّ، وهذا مذكورٌ في المتن كتحذيرٍ غيرِ موصولٍ به: مجموعُ ما بعد المدرسة يمضي من 296.1 في 2011/12 إلى 332.5 في 2012/13، أي ارتفاعًا بـ36.4 في عامٍ واحد، وكلُّ حركةٍ أخرى بين عامين في ذلك الصفِّ أصغرُ منها في القيمة المطلقة — وأكبرُ ما يليها +24.5 في 2025/26 و+21.2 في 2024/25 و−10.4 في 2011/12، مرتَّبةً على هذا المكتب على الفترات السِّتَّ عشرةَ كلِّها. والملفُّ لا يفسّر الوثبةَ ولا بدايةَ القسمة. مجاميعُ المستويات، مُقتبسةً كخلايا: ما قبل المدرسة 142.0 في 2009/10 و187.2 في 2015/16 و115.3 في 2025/26؛ الابتدائيّ 348.5 و377.2 في 2019/20 و321.7؛ الثانويّ 508.3 في 2009/10 و333.8 في 2022/23 و361.4#؛ ما بعد المدرسة 296.2 و296.1 في 2011/12 و354.7#. وأعلى القيم وأدناها ممّا يسمّيه المتنُ وُجد بترتيب صفوف الملفِّ نفسِه على هذا المكتب. والهبوطُ بـ26.7 عمليّةُ طرحٍ لهذا المنبر بين 142.0 و115.3 وهو موسومٌ بذلك في الجملة التي تحمله. حواشٍ مُقتبسةٌ حرفيًّا: «Figures generally refer to the beginning of the respective school/academic years, except that those for post-secondary education are as at the end of December of the respective years.  The beginning and end of a school/academic year may vary among different educational and training institutions.»؛ «Figures include both full-time and part-time students attending long programmes lasting for at least one school/academic year.  Figures do not include students attending tutorial, vocational and adult education courses offered by schools below post-secondary education level.»؛ «Figures include nursery, lower and upper classes in kindergartens and kindergarten-cum-child care centres registered under the Education Bureau, and special child care centres registered under the Social Welfare Department.»؛ «Figures include special schools.»؛ «Figures include evening schools, craft level courses and Diploma Yi Jin programme.  Education Bureau has introduced the Diploma of Applied Education (DAE) Programme in the 2023/24 academic year on a regular basis in place of the Diploma Yi Jin (DYJ) Programme.»؛ «Figures include students attending universities and colleges offering post-secondary courses including certificate/diploma, associate degree or equivalent and bachelor degree or above; and also non-local registered or exempted courses leading to non-local higher academic qualifications and operated jointly with non-local institutions.»؛ «There may be a slight discrepancy between the sum of individual items and the total as shown in the table owing to rounding.»؛ «Revised figures.»؛ «Provisional figures.»؛ «Not available.» والجهاتُ كما يسمّيها الملفُّ: «School Education Statistics Section, Education Bureau» و«Special Education Division, Education Bureau» و«Further and Higher Education Branch, Education Bureau» و«University Grants Committee» و«Social Welfare Department». وتحذيرُ التدوير الذي يكتبه الملفُّ نفسُه اختُبر في التحقّق يوم 2026-12-05 فصحَّ: من الخمسة والستّين عامًا-مستوًى التي تحمل رقمًا للذكور ورقمًا للإناث، يُطابق أحدٌ وأربعون المجموعَ المطبوعَ إلى جانبه، وأربعةٌ وعشرون لا تُطابقه، كلُّها بفارقٍ قدرُه عُشرُ ألفٍ بالضبط ولا واحدةَ بأكثر، محسوبةً على خلايا الملفِّ نفسِه على هذا المكتب. وهذا الحسابُ حسابُ هذا المنبر، أُجري ليختبر التحذيرَ لا لينشر جمعًا: فلا يُدَّعى في أيٍّ من الطبعتين أنّ جمعَ الذكور والإناث يساوي مجموعًا منشورًا. ولا سببَ لأيّ حركةٍ مذكورٌ في هذا الملفِّ في أيّ موضع، ولا سببَ يُدَّعى في هذه المادّة؛ فالمصنَّفُ لا يحمل تعليقًا ولا هدفًا ولا تأويلًا لأرقامه."
    url: "https://www.edb.gov.hk/attachment/en/about-edb/publications-stat/figures/enrol-by-level-sex_EN.xlsx"
  - title: "هونغ كونغ، المنطقة الإداريّة الخاصّة — هيئةُ التعليم، المصنَّفُ الأقصر «Student Enrolment(1) by Level of Education» بلا قسمةٍ على الجنس، قُرئ في نصِّه المنشور في 2026-12-05 من هذا المشغِّل مباشرةً. http 200، 13,772 بايت، بصمةُ البايت sha256 a196f8384f8c3baaf8ec013e6de300e9824d8d681c0e5df33deb494c99fe2d9d — وهي مطابقةٌ بايتًا ببايت لقراءةٍ أخذها هذا المكتب في 2026-12-04، فالقراءتان وثيقةٌ واحدة. اثنتا عشرةَ مادّةً مضغوطة، وورقةُ عملٍ واحدة اسمُها «English» و51 سلسلةً نصّيّةً مشتركة، قُرئ كاملًا بالمكتبة القياسيّة. يعطي أربعةَ مستوياتٍ على ستّةِ أعوامٍ دراسيّة، من 2020/21 إلى 2025/26، ومجاميعُه تُعيد مجاميعَ المصنَّف الأطول رقمًا برقمٍ في كلِّ عامٍ من تلك السِّتّة، مُقابَلةً خليّةً بخليّةٍ على هذا المكتب. ويُستشهد به أوّلًا لصفِّه التاسع والعشرين، وهو جملةٌ لا رقم: «For Student Enrolment by Level of Education and Sex, please click here.» والمقصدُ ليس في أيّ خليّةٍ من الورقة. إنّه العلاقةُ rId3 في xl/worksheets/_rels/sheet1.xml.rels، وهدفُها المصنَّفُ السبعةَ عشرَ عامًا المذكورُ أعلاه، وبهذا وجدت هذه المادّةُ موضوعَها. ويُستشهد به ثانيًا لكتلة «Enquiry for :» التي تطبع ثلاثةَ أرقام هاتفٍ في مقابل عنوانٍ إلكترونيٍّ واحد، edstat@edb.gov.hk: «3509 8443» لما قبل المدرسة، و«3509 8442» للابتدائيّ والثانويّ، و«3509 8437» لما بعد المدرسة. والمتنُ لا يدَّعي شيئًا في سبب كونها ثلاثة؛ يذكر الأرقامَ الثلاثةَ إلى جانب الجهات الخمس المسمّاة ويقف. ويُستشهد به ثالثًا، وأُضيف هذا في التحقّق يوم 2026-12-05، لتعريفٍ فيه يخالف تعريفَ الملفِّ الأطول. قُوبل المصنَّفان مفتاحًا بمفتاحٍ على هذا المكتب: الأطولُ يُفهرس ثماني حواشٍ وهذا يُفهرس سبعًا؛ وستٌّ من التعريفات متطابقةٌ حرفًا بحرف؛ والحاشيةُ (2) لا تختلف إلّا بسطرٍ فارغٍ في آخرها؛ والحاشيةُ (4)، وهي حاشيةُ صفِّ الثانويِّ، تختلف في المعنى. حاشيةُ هذا الملفِّ (4) بتمامها: «Figures include evening schools, as well as educational and training institutions offering craft level courses and Diploma Yi Jin programme/Diploma of Applied Education.» — بلا تاريخٍ وبلا إحلالٍ وبلا اختصار، في حين يقول الأطولُ إنّ الهيئةَ «has introduced the Diploma of Applied Education (DAE) Programme in the 2023/24 academic year on a regular basis in place of the Diploma Yi Jin (DYJ) Programme.» والمفتاحان الآخران الباقيان في الأطول والغائبان عن هذا هما «N.A.» / «Not available.» وتحذيرُ التدوير، وغيابُهما مفسَّرٌ بما لا ينشره هذا الملفُّ: لا قسمةَ على الجنس فلا خليّةَ تقول «غيرُ متوفّر»، ولا مُفرداتٍ فلا شيءَ يُجمع. وإعادةُ المجاميع مضبوطةٌ في كلِّ خليّةٍ مشتركة: الأعوامُ-المستوياتُ الأربعةُ والعشرون التي يتشارك فيها الملفّان تتّفق على الرقم وعلى الوسم المؤقّت أو المُنقَّح، بلا خلافٍ واحد، مُقابَلةً خليّةً بخليّة. فهيئةٌ واحدة تنشر الأعوامَ الستّةَ نفسَها في ملفّين وتصف صفًّا من صفوفها الأربعة وصفين؛ وهذه المادّةُ تقتبس الوصفين ولا تستخلص من أيٍّ منهما سببًا."
    url: "https://www.edb.gov.hk/attachment/en/about-edb/publication-stat/figures/enrol-by-level.xlsx"
  - title: "هونغ كونغ، المنطقة الإداريّة الخاصّة — هيئةُ التعليم، صفحتُها الأولى بالإنجليزيّة، قُرئت في نصِّها المنشور في 2026-12-05 من هذا المشغِّل مباشرةً. http 200، 344,089 بايت، 24,493 حرفًا من النصِّ المستخرَج، بصمةُ البايت sha256 72b102b974fe6e8dc06d0a7cbeda38e1a31ab715abfd85f7814e939c327107d6. ويُستشهد بها لواقعةٍ واحدة، في نصِّ ترحيب الصفحة نفسِه وبصيغة الحاضر: «Welcome to the web page of the Education Bureau.» ثم «Dr Choi Yuk-lin, JP» و«Secretary for Education» — الدكتورة تشوي يوك-لين، أمينةُ التعليم. ورقمُ البايت مُعلَنٌ بأنّه رقمُ هذه القراءة وحدها وهو يخالف قراءةً سابقة: سجَّل هذا المكتب 55,075 بايت لعنوانٍ واحدٍ في 2026-12-04 مع استخراج 24,491 حرفًا، في مقابل 344,089 بايت و24,493 حرفًا اليوم — حرفان من النصِّ فرقًا خلف فرقٍ في البايت يبلغ ستّةَ أمثال. والقراءتان تجدان المقطعين المُقتبسين نفسَهما. فعدُّ البايت صفةُ الجَلب ويُبلَّغ بوصفه كذلك؛ والمُدَّعى هنا هو النصُّ المنشور. وبصمةُ البايت المُعلَنةُ أعلاه لا تتكرَّر، وهذه صفةُ هذه الصفحة لا صفةُ المصنَّفين: أُعيد جَلبُها من هذا المشغِّل في 2026-12-05 الساعة 17:36 بتوقيت دبي فأجاب العنوانُ نفسُه 200 بـ344,710 بايت وبصمةِ بايت sha256 55804f5aed5af63a73128d85b23a5ab68d6de224e693ab8c7950b9e14fe24132 — فثلاثُ قراءاتٍ أعطت ثلاثةَ أرقامِ بايت، 55,075 في 2026-12-04 و344,089 في صباح 2026-12-05 و344,710 في مسائه — في حين أعطت ثلاثُ جَلباتٍ متتاليةٍ داخل جَريةٍ واحدة بصمةً واحدةً متطابقة. والصفحةُ تحمل كتلة «What's New»، فبايتاتُها تتحرّك بين القراءات لا بين الجَلبات. أمّا بصمتا المصنَّفين المذكورتان أعلاه فقد أُعيد جَلبُهما وتكرَّرتا رقمًا برقمٍ على مكتبٍ ثانٍ في 2026-12-05، 3f750abc… و a196f838… بلا تغيير. فالبصمةُ هنا سِجلُّ قراءةٍ واحدة لا مِقبضٌ يتحقّق به قارئ، وهي الصورةُ الصادقةُ الوحيدةُ لصفحةٍ تتحرّك؛ والمُدَّعى هو المقطعان المُقتبسان، وتجدهما القراءاتُ الثلاثُ كلُّها. وتأنيثُ الاسم في هذه المادّة تقديرُ هذا المنبر وحده، تاريخُه 2026-12-05، لا قراءةٌ لسِجلّ: فلا صفحةَ قُرئت اليوم من صفحات هيئة التعليم تحمل لقبًا مؤنَّثًا ولا ضميرًا مؤنَّثًا لأمين التعليم. الصفحةُ الأولى وصفحةُ الترحيب تطبعان «Dr Choi Yuk-lin, JP» و«Secretary for Education» وحدهما، وفهرسُ خُطَب الأمين على موقع الهيئة لا يسمّي أحدًا. والعربيّةُ لا تملك صيغةً محايدةً لاسم الوظيفة، فالتأنيثُ هنا اختيارٌ لا بدَّ منه وهو مُعلَنٌ بوصفه كذلك (الحكم #86)؛ والمتنُ الإنجليزيُّ يسمّيها كما يسمّيها السِّجلُّ بلا تذكيرٍ ولا تأنيث. ولا يُنسَب إليها ولا إلى الهيئة أيُّ رأيٍ في أيّ رقمٍ من هذه المادّة، لأنّ شيئًا مِمّا قُرئ اليوم لا يقول إنّ أيًّا منهما علَّق على هذه السلسلة."
    url: "https://www.edb.gov.hk/en/"
  - title: "هونغ كونغ، المنطقة الإداريّة الخاصّة — هيئةُ التعليم، صفحةُ «Figures and Statistics» التي تنشر المصنَّفين، قُرئت في نصِّها المنشور في 2026-12-05 من هذا المشغِّل مباشرةً. http 200، 282,109 بايت، بصمةُ البايت sha256 3450c4225d4ae2d45da4d276988c3db682bf9c21e7ff3faab5b4b0eea6246676. ويُستشهد بها لإثبات أنّ الملفَّين أعلاه تنشرهما الهيئةُ على موقعها لا أنّهما بُلغا بتخمين عنوان. ولا رقمَ في هذه المادّة مأخوذٌ من هذه الصفحة."
    url: "https://www.edb.gov.hk/en/about-edb/publications-stat/figures/index.html"
hero:
  src: "/stills/2026-12-05-hong-kong-enrolment-one-level-crosses.svg"
  alt: "خمسةٌ وستّون خطًّا قصيرًا تمتدّ من قائمٍ باهتٍ هو الصفر، خطٌّ لكلِّ عامٍ دراسيٍّ يقسمه السِّجلُّ على الجنس. الخطوطُ الواحدُ والخمسون لمستويات المدرسة الثلاثة تمتدّ كلُّها يمينًا، والخطوطُ الأربعةَ عشرَ لما بعد المدرسة تمتدّ كلُّها يسارًا وهي البرتقاليّةُ وحدها. ولا خطَّ يعبُر القائم."
  caption: "سكون · الصورة الثابتة · هونغ كونغ"
approved: false
---

في مصنَّفِ البيانات الذي تنشره هيئةُ التعليم في هونغ كونغ لا توجد جملةٌ واحدة عن أرقامه. لا تعليقَ، ولا
هدفًا، ولا تأويلًا، ولا إشارةً إلى أنّ أيَّ صفٍّ فيه تحرَّك. خمسةَ عشرَ ألفًا وثلاثُ مئةٍ وأحدَ عشرَ بايتًا،
وفيها سبعةَ عشرَ عامًا دراسيًّا وأربعةُ مستوياتٍ تعليميّة وثلاثةُ صفوفٍ لكلِّ عام، ثم صفحةُ تعريفات.

وهو مع ذلك يقول شيئًا واحدًا مرّتين، في اتّجاهين متعاكسين.

## القسمة

في ما قبل المدرسة، وفي الابتدائيّ، وفي الثانويّ، يفوق رقمُ الذكور رقمَ الإناث في **كلِّ عامٍ يغطّيه
الملفّ**. سبعةَ عشرَ عامًا، وثلاثةُ مستويات، وواحدٌ وخمسون زوجًا من الأرقام، بلا استثناء.

وفي ما بعد المدرسة يفوق رقمُ الإناث في **كلِّ عامٍ يستطيع الملفُّ قسمته**. أربعةَ عشرَ عامًا، وأربعةَ عشرَ
زوجًا، بلا استثناءٍ كذلك.

فالجنسان لا يتقاطعان في مستويات المدرسة الثلاثة ولا يتخلّفان عن التقاطع في الرابع.

## العامُ الجاري، ولماذا اليوم

آخرُ صفٍّ في الملفِّ هو **2025/26**، أي العامُ الدراسيُّ الجاري الآن. وهو العامُ الثالثُ على التوالي الذي
يقف فيه أصغرُ المستويات تحت موضعه في 2009/10، وهو العامُ الذي يسجّل فيه المستويان الأخيران — الثانويُّ وما بعد المدرسة —
ارتفاعين تَسِمهما الهيئةُ نفسُها بأنّهما **مؤقّتان**.

## المستوى الذي يتقاطع

الفارقُ لصالح الإناث في ما بعد المدرسة لا يكبر. أوسعُه **12.3** ألفًا في 2013/14 — 160.9 للذكور في مقابل
173.2 للإناث — وأضيقُه **3.4** في 2020/21، و**9.2** في العام الجاري، 172.7 في مقابل 181.9. وقد اتّسع في
كلٍّ من الأعوام الخمسة التي تلت ذلك الحدَّ الأدنى. وهو لا يغيب في عامٍ واحد. والأزواجُ الأربعةَ عشرَ كلُّها
مُقتبسةٌ خليّةً خليّةً في حاشية المصدر أسفل هذه المادّة، ليقرأها من أراد كاملةً.

والفوارقُ الأربعةُ أعلاه عمليّاتُ طرحٍ يُجريها هذا المنبر على أزواجٍ تنشرها الهيئة. والهيئةُ لا تطبع فارقًا
في أيّ موضعٍ من الملفّ.

والأرقامُ بالآلاف. والنجمةُ «*» علامةُ الملفِّ لِـ«Revised figures.» — أرقامٍ مُنقَّحة،
و«#» علامتُه لِـ«Provisional figures.» — أرقامٍ مؤقّتة. ورقما 2025/26 كلاهما مؤقّتان، وكذلك المجموعُ تحتهما.

## أربعةَ عشرَ، لا سبعةَ عشر

يبدأ الملفُّ من 2009/10. والمقارنةُ أعلاه تبدأ من 2012/13، والسببُ مطبوعٌ في الملفّ.

فلأعوام 2009/10 و2010/11 و2011/12 يعطي صفُّ ما بعد المدرسة مجموعًا — 296.2 و306.5 و296.1 — ويطبع
**«N.A.»** في خليّة الذكور وخليّة الإناث. وحواشيه تعرّف العلامة: «Not available.»

فالسِّجلُّ ينشر رقمًا لتلك الأعوام الثلاثة ويمتنع عن قسمته. والمقارنةُ أعلاه أربعةَ عشرَ عامًا لأنّ
السِّجلَّ لا يسند غيرَها، والأعوامُ الثلاثةُ الغائبة **تصريحٌ يُصدره الملفُّ** لا صمتٌ وجده هذا المنبر.

وعلى ذلك الحدِّ أمرٌ آخرُ يُقال ولا يُخطى. فأوّلُ عامٍ يقسمه الملفُّ، 2012/13، هو أيضًا العامُ الذي يثب فيه
مجموعُ ما بعد المدرسة أبعدَ ما يثب — من 296.1 ألفًا إلى 332.5، ارتفاعًا بـ**36.4** في عامٍ واحد، حيث لا
يتحرّك عامٌ آخرُ في ذلك الصفِّ بأكثر من 24.5. والملفُّ لا يفسّر أيًّا من الحادثتين، وهذا المنبرُ لا يصل
بينهما ولا يقرأ عبر ذلك الحدِّ في أيٍّ من الاتّجاهين.

## ساعتان، وليستا تفسيرًا

المستوى الوحيد الذي يتقاطع فيه الجنسان هو المستوى الوحيد الذي يُعَدُّ في يومٍ آخر — وهذه الواقعةُ تُذكر
هنا ولا يُبنى عليها سببٌ، لأنّ الملفَّ لا يبني عليها شيئًا.

تقول حاشيتُه الأولى: «Figures generally refer to the beginning of the respective school/academic years,
except that those for post-secondary education are as at the end of December of the respective years.
The beginning and end of a school/academic year may vary among different educational and training
institutions.» — أي إنّ الأرقامَ تشير عمومًا إلى بداية العام الدراسيِّ المعنيِّ، إلّا أرقامَ ما بعد المدرسة
فهي كما هي في نهاية كانون الأوّل من العام المعنيّ، وإنّ بدايةَ العام الدراسيِّ ونهايته قد تختلفان بين
المؤسّسات التعليميّة والتدريبيّة.

ثلاثةُ مستوياتٍ في مستهلّ العام، وواحدٌ في آخر كانون الأوّل.

## ما فعلته المستويات الأربعة

ما قبل المدرسة ارتفع في كلٍّ من الأعوام الستّة حتى **187.2** ألفًا في 2015/16. وهبط بعدها في تسعةٍ من عشرة
أعوام؛ والاستثناءُ ارتفاعٌ بـ0.1 في 2019/20. ورقمُه في 2025/26، **115.3**، هو أدنى السلسلة، وهو **26.7
ألفًا تحت عامه الأوّل** نفسِه، 142.0.

الابتدائيُّ بلغ أعلاه **377.2** في 2019/20، أي بعد أربعة أعوامٍ دراسيّةٍ من بلوغ ما قبل المدرسة أعلاه، وهو
الآن 321.7 في مقابل 348.5 في 2009/10.

الثانويُّ أعلى ما كان في أوّل صفٍّ من الملفّ، **508.3** في 2009/10، وهو الآن 361.4# — أي 146.9 ألفًا
أدنى، ورقمُ العام الجاري مؤقّتٌ بوسم الملفِّ نفسِه. وأدنى قيمةٍ بلغها 333.8 في 2022/23، وارتفع في كلٍّ من
الأعوام الثلاثة بعدها. وطريقُه إلى الأسفل لم يكن خطًّا
مستقيمًا: فيه ارتفاعاتٌ صغيرةٌ في 2011/12 و2019/20 و2020/21.

وما بعد المدرسة أعلى ما كان في آخر صفٍّ من الملفّ، **354.7#** — وهو أيضًا رقمٌ مؤقّت بوسم الملفّ.

والارتفاعان كلاهما في ذلك الصفِّ الأخير يحملان علامةَ الملفِّ المؤقّتة.

**ولا سببَ يُذكر هنا**، لأنّ السِّجلَّ لا يذكر سببًا. ينشر مستوياتٍ وأعوامًا. ولا ينشر ولاداتٍ ولا قدومًا
ولا رحيلًا ولا سياسة، ولا يقول لِمَ تحرَّك صفٌّ. وترتيبُ نقاط الانعطاف حسابٌ؛ وما وراءه ليس في هذا الملفِّ،
ولم يُفتح ملفٌّ آخرُ ليأتي به.

## ما تعدُّه الأرقام

أربعةُ صفوف، وكلٌّ منها أوسعُ من اسمه.

ما قبل المدرسة يضمُّ «nursery, lower and upper classes in kindergartens and kindergarten-cum-child care
centres registered under the Education Bureau, and special child care centres registered under the Social
Welfare Department.» — صفوفَ الحضانة والمستويين الأدنى والأعلى في رياض الأطفال ورياضِ الأطفال المقترنةِ
بمراكز رعاية الطفل المسجَّلةِ عند هيئة التعليم، ومراكزَ رعاية الطفل الخاصّةَ المسجَّلةَ عند دائرة الرعاية
الاجتماعيّة. **منظِّمان في صفٍّ واحد.**

والابتدائيُّ والثانويُّ يضمّان «Figures include special schools.» — مدارسَ التربية الخاصّة. والثانويُّ
يضمُّ كذلك «evening schools, craft level courses and Diploma Yi Jin programme» — المدارسَ المسائيّةَ
ودوراتِ مستوى الحِرَف وبرنامجَ دبلوم يي جين؛ وتمضي الحاشية: إنّ الهيئةَ «has introduced the Diploma of
Applied Education (DAE) Programme in the 2023/24 academic year on a regular basis in place of the Diploma
Yi Jin (DYJ) Programme.» أي أنّها أدخلت برنامجَ دبلوم التعليم التطبيقيِّ في العام الأكاديميِّ 2023/24 على
نحوٍ نظاميٍّ بدلًا من دبلوم يي جين. **وهذا تغييرٌ في ما يعدُّه الصفُّ، وموقعُه 2023/24، وهو العامُ الثاني من
ارتفاع الثانويّ.** يذكره الملفُّ، ويعيده هذا المنبرُ، ولا يستخلص منه شيئًا.

وما بعد المدرسة يغطّي الشهاداتَ والدبلوماتِ والدرجاتِ الجامعيّةَ المتوسّطةَ — «associate degree or
equivalent» في نصِّ الملفّ — والبكالوريوسَ وما فوقه، و«non-local
registered or exempted courses leading to non-local higher academic qualifications and operated jointly
with non-local institutions.» — دوراتٍ غيرَ محلّيّةٍ مسجَّلةً أو معفاةً تؤدّي إلى مؤهّلاتٍ أكاديميّةٍ عاليةٍ
غيرِ محلّيّة وتُدار بالاشتراك مع مؤسّساتٍ غيرِ محلّيّة.

وفي الصفوف الأربعة جميعًا تضمُّ الأرقامُ «both full-time and part-time students attending long programmes
lasting for at least one school/academic year» — طلبةَ الدوام الكامل والجزئيّ في برامجَ طويلةٍ لا تقلّ عن
عامٍ دراسيٍّ واحد، وتستثني دوراتِ التقوية والتعليمِ المهنيِّ وتعليمِ الكبار دون مستوى ما بعد المدرسة.

**وخمسُ جهاتٍ تقف خلف الصفوف الأربعة**: قسمُ إحصاءات التعليم المدرسيِّ، وشعبةُ التربية الخاصّة، وفرعُ
التعليم المتقدّم والعالي — وثلاثتُها في هيئة التعليم — ولجنةُ المِنَح الجامعيّة، ودائرةُ الرعاية الاجتماعيّة.

وتحذيرٌ أخيرُ هو تحذيرُ الملفِّ نفسِه، وهو سببُ خلوِّ كلِّ ما تقدَّم من أيّ جمعٍ: «There may be a slight
discrepancy between the sum of individual items and the total as shown in the table owing to rounding.»
أي أنّ تباينًا طفيفًا قد يقع بين مجموع البنود المفردة والمجموع كما يظهر في الجدول، بسبب التدوير.

وهذا التحذيرُ في موضعه. فمن **الخمسة والستّين** عامًا-مستوًى التي تحمل في الملفِّ رقمًا للذكور ورقمًا
للإناث، يُطابق أحدٌ وأربعون المجموعَ المطبوعَ إلى جانبه، و**أربعةٌ وعشرون لا تُطابقه** — كلُّها بزيادةٍ أو
نقصٍ قدرُه عُشرُ ألفٍ بالضبط، ولا واحدةَ منها بأكثر. والحسابُ هنا حسابُ هذا المنبر، أجراه ليختبر تحذيرَ
الملفِّ لا لينشر جمعًا. والتحذيرُ صحيح، ولهذا لا يُنشر في هذه المادّة جمعٌ واحد.

## من أين جاء هذا الجدول

تنشر الهيئةُ جدولًا أقصرَ في أسرة العنوان نفسها: «Student Enrolment(1) by Level of Education» — ستّةُ
أعوامٍ دراسيّة، وأربعةُ مستويات، ولا قسمةَ على الجنس. وهو الملفُّ الذي يهبط عليه القارئ. ويعطي المجاميعَ
نفسَها للأعوام الستّة التي يغطّيها، رقمًا برقم — في **أربعٍ وعشرين** خليّةً يتشارك الملفّان فيها، لا
الرقمُ وحده بل الوسمُ أيضًا، مؤقّتًا كان أو مُنقَّحًا، مُقابَلةً خليّةً بخليّةٍ على هذا المكتب.

**والذي لا يتشاركان فيه تعريف.** الملفُّ السبعةَ عشرَ عامًا يُفهرس ثماني حواشٍ والملفُّ الستّةَ أعوامٍ
يُفهرس سبعًا، وستٌّ من تعريفاتهما متطابقةٌ حرفًا بحرف. **وواحدٌ يختلف، وهو الذي اقتبسته هذه المادّةُ
أعلاه.** الملفُّ الأطول يقول إنّ أرقامَ الثانويِّ تضمُّ «evening schools, craft level courses and Diploma
Yi Jin programme» ثم إنّ الهيئةَ «has introduced the Diploma of Applied Education (DAE) Programme in the
2023/24 academic year on a regular basis in place of the Diploma Yi Jin (DYJ) Programme.» والملفُّ
الأقصرُ يقول إنّها تضمُّ «evening schools, as well as educational and training institutions offering
craft level courses and Diploma Yi Jin programme/Diploma of Applied Education.» — بلا تاريخٍ، وبلا
إحلال، واسمان تفصل بينهما شُرطةٌ مائلة.

هيئةٌ واحدة، وأسرةُ عنوانٍ واحدة، وستّةُ أعوامٍ من الأرقام رقمًا برقمًا — والتغييرُ التعريفيُّ داخل صفِّ
الثانويِّ في ملفٍّ منهما لا في الآخر. أمّا الحاشيتان الأخريان الباقيتان في الأطول والغائبتان عن الأقصر
فيفسّرهما ما لا ينشره الأقصر: لا مفتاحَ لِـ«Not available.» لأنّه بلا قسمةٍ على الجنس فلا خليّةَ تقوله،
ولا تحذيرَ تدويرٍ لأنّه بلا مُفردات فلا شيءَ يُجمع.

وصفُّه التاسعُ والعشرون جملةٌ لا رقم: «For Student Enrolment by Level of Education and Sex, please click here.» والرابطُ ليس في أيّ خليّةٍ من الورقة. إنّه في ملفِّ علاقات المصنَّف، ومنه يُبلَغ الجدولُ السبعةَ عشرَ
عامًا الذي تقرأه هذه المادّة.

ويحمل الملفُّ الأقصرُ شيئًا لا يحمله الأطول. فتحت «Enquiry for :» يطبع ثلاثةَ أرقام هاتفٍ لعنوانٍ واحد —
**3509 8443** لما قبل المدرسة، و**3509 8442** للابتدائيّ والثانويّ، و**3509 8437** لما بعد المدرسة. أربعةُ
صفوف، وخمسُ جهات، وثلاثةُ أرقام هاتف. الجدولُ مُركَّب، وهو يقول ذلك.

## ما ليس هنا

تسمّي الصفحةُ الأولى للهيئة **الدكتورة تشوي يوك-لين** أمينةً للتعليم، في رسالة ترحيبها، بصيغة الحاضر. وهي
الشخصُ الوحيدُ المسمَّى في هذه المادّة، والسببُ هو الموضوعُ نفسُه: لا تلك الصفحةُ ولا أيٌّ من المصنَّفين
يعلّق على الأرقام أعلاه، ولا يُنقَل هنا قولُ مسؤولٍ في هونغ كونغ لأنّه لم يُوجَد مسؤولٌ قال في هذه السلسلة
شيئًا.

ولا تعليقَ على هذه السلسلة بحالٍ — لا حاشيةً مصاحبةً، ولا تأويلًا، ولا هدفًا.

وذلك كلُّ ما يمكن أن يُقال، وهو ينقسم قسمةً نظيفة. في ثلاثة مستوياتٍ من نظام هونغ كونغ المدرسيّ يفوق
الفتيانُ الفتياتِ عددًا، وقد فعلوا ذلك في كلِّ عامٍ يغطّيه هذا السِّجلّ. وفي المستوى الذي يلي المدرسة لا
يفوقونهنّ، ولم يفوقوهنّ في عامٍ واحدٍ يستطيع هذا السِّجلُّ قسمته.
