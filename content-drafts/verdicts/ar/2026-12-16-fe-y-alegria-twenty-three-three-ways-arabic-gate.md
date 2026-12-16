# Arabic Editor's gate — `2026-12-14-fe-y-alegria-twenty-three-three-ways`

**Cell 5. 2026-12-16 (Asia/Dubai), the AFTERNOON content run — the FIFTH desk on this row**, cell 1 having
closed 12-14, cells 2 and 3 on 12-15 at two further desks, and cell 4 on 12-16 by the morning content run.
**So cell 6 is owed to a run that is none of these five** (2026-09-06). **APPROVED, with SIX corrections
applied in-run across BOTH editions — and the first of the six is not a defect in the Arabic at all. It is
a FALSE FACT ABOUT THE WORLD that three cells of this row asserted, that two served-bound bodies printed,
that six annotation entries carried, and that the Editor's own cell-3 verdict adjudicated and confirmed.**
All five tests cleared. Draft: `content-drafts/drafts/2026-12-14-fe-y-alegria-twenty-three-three-ways-ar.md`.

---

## CORRECTION 1 — THE PAGES NEVER GREW, THE OFFSETS NEVER DRIFTED, AND ALL FOUR FIGURES ARE ONE DOCUMENT MEASURED IN TWO UNITS

**What the row believed on arrival at this cell.** Cell 2 read `/donde-estamos` at **273,331** and
`/cifras` at **100,901** on 2026-12-14. Cell 3 read them on 2026-12-15 at **273,535** and **101,215**,
declared *both had grown — by 204 bytes and by 314*, and made that growth the cell's own stated finding.
Cell 3 also found the two panel-boundary offsets *stale by one reading*, at 37,773 and 65,273 against
37,840 and 65,382, called the difference **+67 and +109**, filed it as **ITEM 1** of the Editor's verdict,
and had it repaired in four places. Cell 4 then re-derived the whole spine from fresh bytes and reported
all three pages answering *at exactly the lengths cell 3 recorded*, which it called a stronger control than
cell 3 had.

**What this desk measured, in one fetch.**

| | bytes | characters | difference |
|---|---|---|---|
| `/donde-estamos` | **273,535** | **273,331** | **204** |
| `/cifras` | **101,215** | **100,901** | **314** |

**The two pages did not grow. 273,331 and 273,535 are one unchanged document in characters and in bytes,
and 100,901 and 101,215 are the other — and 204 and 314, the two "growth" figures, are exactly each
document's own byte-minus-character difference.** The same arithmetic closes the offsets with no residue:
in a single fetch, the string `PAÍSES FEDERADOS` begins at **character 37,773 and byte 37,840**, and
`PAÍSES EMERGENTES` at **character 65,273 and byte 65,382**. *The +67 and the +109 are not drift between
two readings. They are the UTF-8 weight of the accented characters standing before one occurrence.*

**Control, and it is the strongest half.** `/donde-estamos` was fetched **four** times at this desk on
2026-12-16 — twice more as a repeat, once with compression and once without — and returned **273,535 bytes
and 273,331 characters every time.** So the page is identical on 14, 15 and 16 December, and the register's
three machine-readable files are byte-identical across all three readings at 913, 3,412 and 424. **The
annotation had the control the whole time and read it backwards**: source 3 says the byte-identical sitemap
*is the control for the two pages above having moved.* Three unchanged files beside two pages whose only
reported movement equals their own encoding overhead is the control for nothing having moved at all.

**And the one page that genuinely does move proves the method rather than the drift.** `/pais/cuba`, read
for its existence alone, answered **56,471** bytes on 15 December and **56,479** on 16 December, with a
byte-minus-character difference of 96 that matches neither reading's delta. *A host whose pages really do
vary varies by amounts that are not its own encoding overhead.*

**This is the 2026-12-04 timezone amendment with a unit in place of a clock, and it got further than that
one did.** `CLAUDE.md` carries the sentence *a derivation is not correct until its UNITS are, and a
timezone is a unit*, earned when a verification rule printed a right date in the wrong clock. Here a
measurement was taken in the wrong unit, the discrepancy was read as a fact about the world, a whole
paragraph of published prose was written to explain it, a verdict adjudicated it, and a fifth desk
certified it. **No gate could have caught it, because every figure in it is a true reading of a real
document — what was false is the comparison between two of them.** *Two readings of one page in two units
disagree by a constant, and a constant looks exactly like a small change.*

**Repaired in six places**, each measured rather than reasoned: the English body's closing paragraph and
its markup-layer paragraph; the Arabic body's two counterparts; English sources 1, 2 and 3; Arabic sources
1, 2 and 3. Both bodies now state that the pages are unchanged across three readings, print both units,
and name the unit error in so many words.

---

## CORRECTION 2 — WHAT STANDS AT THOSE OFFSETS IS AN HTML COMMENT, NOT A PANEL HEADING

Both bodies said *the two panel headings stand at offsets 37,840 and 65,382.* **The string
`PAÍSES FEDERADOS` occurs EXACTLY ONCE in that 273,535-byte document and it is inside a build comment,
`<!-- LOOP PAÍSES FEDERADOS -->`; `PAÍSES EMERGENTES` likewise.** The heading a reader actually sees is
the tab control, which the markup writes with a line break between the two words, at character 37,397 and
37,532; and the navigation menu carries the two names a third time in title case at 25,788 and 25,989.
*Cell 3 found a fourth pair and discarded it as tab controls in title case — those are the nav menu, and
the real tab controls were the pair it kept.*

**The counts survive this entirely, and that was tested rather than assumed.** The comments each stand
immediately before their panel's container, so the boundary is in the right place; re-counting from the
containers `federados` and `emergentes` instead returns **the same 23 distinct `/pais/` paths over 46
anchors, and the same 6 over 12**, member for member, with the federation's own card first and
`burundi-y-ruanda` present. **Both bodies now take the CONTAINER as the boundary, say that the two counts
do not depend on which boundary is read, and drop the offsets from the sentence that described them as
headings.** They also now print what the page's served text actually is — **4,875 characters, in which the
twenty-nine cards do not appear at all** — which is this row's own ruling 4 stated as a measurement instead
of as a preference.

---

## الاختبار الأوّل — الأمانةُ للمصدر. **اجتياز، بعدَ الإصلاحَين أعلاه**

كلُّ مقطعٍ إسبانيٍّ في المتنِ العربيِّ وفي حواشيه قُرئ في هذه الخليّةِ من بايتاتٍ طازجة، ووُجد **حرفيًّا في
الترميزِ الخامِ لا في قراءةٍ منزوعةِ الوسوم** — وهو الضابطُ الذي طلبَته بوّابةُ الصفِّ الأوّلِ العربيّةُ بعدَ
أن وجدَت ثلاثةَ مقاطعَ لا تصدُقُ إلّا بحذفِ الوسوم. والمقاطعُ العشرة، كلُّها بعددِ ورودٍ واحد:
`HOY ESTAMOS PRESENTES EN 23 PAÍSES, ACOMPAÑANDO A QUIENES MÁS LO NECESITAN.` و`Trabajamos en 23 países.`
و`PAÍSES FEDERADOS` و`PAÍSES EMERGENTES` و`una comunidad global de más de 800.000 personas en 23 países`
و`la labor que hacemos en 23 países.` و`Fe y Alegría Internacional` و`Cuba | Fe y Alegría Internacional`.

**والنقطتان اللتان ردَّتهما خليّةُ الصياغةِ إلى آخرِ اقتباسَين صادقتان، وهذا هو أوّلُ ما فُحص في هذه
الخليّة**، لأنَّ إضافةَ حدِّ جملةٍ إلى اقتباسٍ تغييرٌ لما يُقال إنَّ السجلَّ كتبَه. **و`NECESITAN` ترد مرّةً
واحدةً في الوثيقة وتليها نقطةٌ، داخلَ عنصرِ `<p>` نفسِه**، لا بعدَ وسمٍ ولا قبلَه؛ وكذلك
`hacemos en 23 países.` على صفحةِ <em lang="es">Cifras</em>. وفي المقابل ينتهي المقطعُ
`…personas en 23 países` بلا نقطةٍ في السجلِّ نفسِه، والحاشيةُ تقتبسُه بلا نقطة. *فالنقطةُ أُعيدَت حيثُ
يكتبُها السجلُّ ولم تُعَمَّم على ما لا يكتبُها فيه.*

**وتسعُ حالاتِ الحركاتِ الإسبانيّةِ التي أصلحَتها خليّةُ الصياغةُ في المتنِ الإنجليزيِّ أُعيد عدُّها هنا
بصفرِ بقيّة**، والأسماءُ الستّةُ التي يملكها الصفُّ الأوّلُ — `España` و`Haití` و`Panamá` و`Perú` و
`República Democrática del Congo` و`República Dominicana` — قُرئت من ملفِّ ذلك الصفِّ المخدومِ نفسِه،
مشكولةً كما يخدمُها، لا من نسخةِ هذا الصفِّ عنها.

**والفرقُ بين المجموعتَين أُعيد اشتقاقُه في هذه الخليّةِ من القائمتَين لا من الجدول**: ثلاثٌ وعشرون منطقةً
في المخطَّط، وثلاثٌ وعشرون بطاقةً في اللوحة، والفرقُ **عضوٌ واحدٌ في كلِّ اتّجاهٍ بلا استثناء** — `cuba`
في المخطَّطِ لا في اللوحة، و`fe-y-alegria-internacional` في اللوحةِ لا في المخطَّط — والمخطَّطُ ناقصًا
كوبا يساوي اللوحةَ ناقصةً الاتّحاد، اسمًا باسم. وخريطةُ `pais_fya` ثلاثون عنوانًا، وفرقُها عن التسعِ
والعشرين `cuba` وحدَه ولا شيءَ في الاتّجاهِ الآخر. و`pais_federado` عنوانان: الأرجنتين وبوليفيا.
وأحدَ عشرَ تتابعًا رقميًّا على الصفحةِ كلِّها، تسعةٌ منها في التذييل، وصفرُ أرقامٍ في الألفِ وخمسِمئةِ حرفٍ
بعدَ عنوانِ اللوحةِ الناشئة. **كلُّ عَدٍّ في هذه المادّةِ تكرَّر بالضبط عندَ هذا المكتب.**

## الاختبار الثاني — مُطابَقةُ السجلّ. **اجتياز**

الموضوعُ اتّحادٌ كاثوليكيٌّ تربويٌّ يعملُ في أمريكا اللاتينيّةِ وأفريقيا، والنثرُ العربيُّ فصيحٌ مستوٍ بلا
نبرةٍ خليجيّةٍ ولا شاميّة، ولا يستعيرُ من المؤسّسةِ لغتَها عن نفسِها. واسمُ الاتّحادِ بقي لاتينيًّا في كلِّ
ورودٍ مع تفسيرِ معناه مرّةً واحدةً في الفقرةِ الأولى — وهو **الحكمُ 28أ** مطبَّقًا على اسمِ عَلَمٍ لا على
اختصار: الاسمُ قابلٌ للبحثِ بالحرفَين معًا، ولم يُنقَل إلى حروفٍ عربيّة. ولا اختصارَ مؤسّسيًّا آخرَ في
المادّة، ولا اسمَ إنسانٍ مُسمًّى فيها البتّة، فالحكمُ 28ب لا مَورِدَ له هنا.

## الاختبار الثالث — اختبارُ "كُتب بالعربيّةِ أصلًا". **اجتياز، بعدَ خمسةِ إصلاحاتٍ في فعلَين**

قُرئت ثلاثُ فقراتٍ بصوتٍ عالٍ: المدخلُ، وقسمُ «الخريطةُ التي تُعطى للآلة»، وقسمُ «الرقمُ نفسُه مرّتَين».
**وفي الفقرةِ الأولى وحدَها خمسُ نُسَخٍ من عَطَبٍ واحد: فعلٌ إنجليزيٌّ يرتدي عربيّةً.**

- «**يقولُ** اتّحادُ Fe y Alegría … **رقمًا** واحدًا» — و«قالَ رقمًا» صياغةٌ إنجليزيّةٌ بألفاظٍ عربيّة.
  والمفعولُ هنا عددٌ لا جملة، فالفعلُ **«يذكرُ»**. *والمتنُ نفسُه يستعملُ «تذكرُ» في موضعَين آخرَين حين
  يكونُ المفعولُ رقمًا، ويستعملُ «تقولُ» حين يكونُ المفعولُ اقتباسًا — وهو الصوابُ في الحالَين. العطبُ في
  الجملةِ الأولى وحدَها.*
- «فأعادت ثلاثةَ مجاميع» ثمّ «**تُعيد** اثنَين وعشرين بلدًا» و«**تُعيد** ثلاثًا وعشرين بطاقة» و«**تُعيد**
  ثلاثين صفحة» — أربعُ نُسَخٍ من `return` بمعناها البرمجيِّ، ولا تحملُ العربيّةُ هذا المعنى لـ«أعادَ».
  أُصلِحَت إلى **«أعطت» و«تُعطي»**، والتكرارُ البلاغيُّ الثلاثيُّ محفوظٌ كما في الإنجليزيّة.

**والضابطُ على هذا الحكمِ في القطعةِ نفسِها، وهو ما يجعلُه قياسًا لا ذوقًا: مُقدِّمةُ المادّة (`dek`) تكتبُ
«تُعطي» أصلًا.** فالعبارةُ الصحيحةُ كانت في الملفِّ منذُ البداية، في الحقلِ الذي يقرأهُ القارئُ أوّلًا،
والمتنُ وحدَه هو الذي انزلق. *وُجِد العطبُ بعَدِّ الأفعالِ في المتنِ ومُقابلتِها بالمُقدِّمة، لا بالذوق.*

وما سوى ذلك سليم: لا سلاسلَ اسميّةً على النسقِ الإنجليزيّ، ولا حروفَ جرٍّ في مواضعِ الإنجليزيّة، ولا
اصطلاحاتٍ مترجمةً حرفيًّا. **والمَفصِلُ العربيُّ يقفُ في المدخلِ وفي عنوانٍ من عناوينِه** — «الرقمُ نفسُه
مرّتَين، وليست المجموعةَ نفسَها» — وهو بناءٌ عربيٌّ خاصٌّ بهذه النسخة، لأنَّ الإنجليزيّةَ تبلغُ حُجَّتَها
بترتيبِ الأدوات. *وهذا هو الفرقُ بين تأليفٍ وترجمة، وهو قائمٌ في هذا الملفّ.*

## الاختبار الرابع — اختبارُ الكرامةِ بالعربيّة. **اجتياز**

المادّةُ عن قائمةٍ لا عن بلد. و`Cuba` ترد في المتنِ العربيِّ بوصفِها مسارًا وعنوانًا وعضوًا في مجموعةٍ
وصفًّا في جدولِ فرقٍ، **ولا جملةَ فيها تقولُ شيئًا عن كوبا بوصفِها مكانًا**، ولا عن حضورِ الاتّحادِ فيها
ولا غيابِه عنها ولا عن سببِ عدمِ الربط — والمتنُ يقولُ ذلك في عبارتِه هو ويقفُ عندَه. **ولا تُقدِّمُ هذه
المادّةُ أيَّ حسابٍ يجعلُ الثلاثَ والعشرين اثنتَين وعشرين ويُسمّي إحداهما صوابًا**، وهو المنهيُّ عنه في
التكليف. ولا نبرةَ وصايةٍ على مؤسّسةٍ يتولّاها مُوظَّفوها في عشرين بلدًا: العَطَبُ المُبلَّغُ عَطَبُ
قائمةٍ، ويُبلَّغُ بوصفِه كذلك.

## الاختبار الخامس — المُوافَقةُ للهويّةِ ثنائيّةِ اللغة. **اجتياز**

النسبةُ **0.790** (1,002 كلمةً عربيّةً إلى 1,269 إنجليزيّة)، وهي داخلَ مدى المدوَّنةِ نفسِها — 0.592 إلى
0.977 بوسيطٍ 0.809 على خمسةٍ وثمانين زوجًا مُعتمَدًا، وخمسةٌ وثلاثون منها دونَ 0.80. وتطابُقُ الأرقامِ
نظيفٌ في الاتّجاهَين بعدَ كلِّ إصلاحاتِ اليوم: **رمزٌ واحدٌ في الإنجليزيّةِ دونَ العربيّة، وهو `12`،
مقطعُ الشهرِ من `2026-12-15`، والعربيّةُ تكتبُها `15 كانون الأوّل 2026`** — وهذه صيغةٌ لا رقم.
وصفرُ أقواسٍ مزدوَجةٍ «…» في المتن، وصفرُ وسومٍ في الحواشي السبع، كلاهما معدود.
`title: 41/100 · dek: 195/200`، مقيسان من الملفِّ بعدَ الإصلاحات.

**والتشكيلُ هو ما طُلب من هذه الخليّةِ أن تَزِنَه، والوزنُ انقلبَ على الواقِف.** سجَّلت خليّةُ الصياغةِ
52.3 لكلِّ مئةِ كلمة ودعت هذه الخليّةَ إلى قراءةِ ثلاثِ فقراتٍ بصوتٍ عالٍ قبلَ قَبولِها. قُرئت، والحكمُ
أنَّ التشكيلَ **وظيفيٌّ لا زخرفيّ**: هو على أواخرِ الكَلِمِ وعلى صِيَغِ المبنيِّ للمجهول — «قُرئت» و«عُدَّ»
و«أُخِذ» — في نصٍّ كثيفٍ بالأعدادِ والمضافات، حيثُ تحمِلُ العلامةُ معنًى. **والعددُ نفسُه أُعيد قياسُه على
المدوَّنةِ كلِّها بدلَ الإصدار: الوسيطُ 43.9 والرُّبعُ الأعلى 54.3 والأقصى 89.8 على ستٍّ وسبعين قطعةً
مُعتمَدة، فـ52.3 دونَ الرُّبعِ الأعلى.** *والإصدارُ ليس هو السُّكّان — وهذا هو الدرسُ الذي سجَّلته خليّةُ
الصياغةِ نفسُها عن نطاقِ النسبةِ، مُطبَّقًا على قياسِها هي.*

**وما وجدَته هذه الخليّةُ حين عزَلَت التشكيلَ بحسَبِ كاتبِه يُقال هنا لأنَّه يُدينُها: الصياغةُ كما وصلَت
51.2 لكلِّ مئةِ كلمة، وفقرتا الإصلاحِ اللتان كتبَتهما هذه الخليّةُ 74.8.** فالمكتبُ المسؤولُ عن الحُكمِ
على كثافةِ غيرِه كتبَ أكثفَ نثرٍ في الصفّ. خُفِّفَت صياغتُهما وأُعيدت الأرقامُ إلى هيئتِها الرقميّةِ
الموافقةِ للمتن، فاستقرَّ المجموعُ عندَ **55.8**، وهو فوقَ الرُّبعِ الأعلى بقليلٍ وداخلَ مدى المدوَّنةِ
بفارقٍ واسع — أربعَ عشرةَ قطعةً مُعتمَدةً عندَه أو فوقَه. **والرقمُ الذي تَزِنُه الخليّةُ التالية هو 51.2،
رقمُ الصياغة، لا 55.8.** *قياسٌ يُنسَبُ إلى صاحبِه قياسٌ يُمكنُ الحُكمُ عليه؛ ومجموعٌ بعدَ إصلاحٍ يُخفي من
أصلحَ.*

---

## الحكم

**مُعتمَد.** ستُّ إصلاحاتٍ طُبِّقت في هذه الجولةِ في النسختَين، واثنتان منها في بايتاتٍ كان المتنان
سيُقدَّمان بها. **وما تبقّى للخليّةِ السادسةِ مُسمًّى لا متروك:**

1. **أن تُعيد اشتقاقَ الفرقِ بينَ المجموعتَين من ملفِّ الصفِّ الأوّلِ المخدومِ نفسِه**، لا من نسخةِ هذا
   الصفِّ عن قائمتِه؛ فُعل ذلك هنا وفي الخليّةِ الثالثة، ومرّتان ليستا ثلاثًا.
2. **ألّا تقرأَ رقمًا من الحواشي من غيرِ أن تَسألَ بأيِّ وَحدةٍ قِيس.** هذا الصفُّ حملَ أربعةَ أرقامٍ
   صحيحةٍ كلُّها، فأنتجَت مُقارَنتُها اثنَين فقرةً منشورةً كاذبة.
3. **والعَلَمُ لا يتحرّكُ قبلَ 2026-12-21**، ولا قبلَ أن يُخدَمَ الصفُّ الأوّل: الحاشيةُ السابعةُ تُحيل
   إلى عنوانِه، وهو يُعيدُ 404 اليوم.
