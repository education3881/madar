# Arabic Editor's gate — `2026-12-08-china-rural-admissions-three-proofs-four-fakes-ar`

**2026-12-08 (Asia/Dubai), morning content run, cell 5 of 8. Verdict: APPROVED WITH THIRTEEN REPAIRS, ALL
APPLIED IN-RUN.**

**The first repair reversed the meaning of the lead paragraph, and nothing but reading the Arabic as Arabic
could have found it.** Every structural check this gate owns was already green before the repair and stayed
green after it.

---

## 1. THE DEFECT THAT MATTERS: the lead said the opposite of what the register says

As composed, the opening sentence read:

> يحلُّ الإشعارُ خطّةً خاصّةً لقبولِ الجامعاتِ تعمل منذ 2012 … **محلَّ خطّةٍ جديدةٍ**، هي الخطّةُ الخاصّةُ
> لقبولِ الجامعاتِ خدمةً لنهضةِ الريف

Parsed as Arabic, that is *the notice puts the plan that has run since 2012 in place of the new Rural
Revitalisation plan* — **the replacement running backwards**, in the piece's first sentence, about the one
fact the piece exists to report.

Two faults produced it, and they are separable:

1. **`يحلُّ` is form I and intransitive** — *X takes the place of Y* — where the sentence needs form IV,
   **`يُحِلُّ`**, *puts X in place of Y*. The two differ by one diacritic and by nothing else in an
   unvocalised reading.
2. **The two operands were in the order the English sentence puts them**, where Arabic `أحلَّ … محلَّ …`
   demands the arriving thing first and the departing thing after `محلَّ`. The English reads *replaces a
   plan that has run since 2012 … with a new one*; the Arabic idiom reverses that order, and the
   composition carried the English order into the Arabic frame.

Repaired to `ويُحِلُّ الإشعارُ خطّةً جديدةً … **محلَّ** خطّةٍ خاصّةٍ … تعمل منذ 2012`, with `محلَّ`
emphasised so the hinge of the sentence is visible.

**THE LESSON IS NOT "CHECK THE LEAD".** It is that **a construction whose two arguments are ordered
differently in the two languages is a defect this operation cannot catch by comparing the editions** — the
EN sentence is correct, the AR sentence is grammatical, both name the same two plans and the same date, and
every instrument we own that puts one byte beside another reads them as agreeing. `qa_pair_frontmatter` was
CLEAN before the repair and is CLEAN after it, because the frontmatter never disagreed. *A composed edition
is not a translation, and the one error class composition adds is the inverted idiom: the words are all
present, all correct, and in the order the other language wants.*

## 2. THE SECOND-SHARPEST: the ledger cell written at cell 4 asserted a declaration the body did not carry

The cell-4 ledger entry, written by the drafter forty minutes earlier, says the 省 / 县 pair was *declared
together because rendering either alone would collapse two levels of the Chinese state into one Arabic
word*. **That is the right reason and the body declared neither.** It declared the three terms of art —
户籍, 学籍, 实际就读 — in one sentence and said nothing about `مقاطعة` for 省, `قضاء` for 县, or
`الوَحَدات الثلاث` for 三统一, all three of which are this desk's coinings and two of which carry a whole
level of a foreign state's administration.

Repaired by adding the declaration the ledger had promised, naming 三统一's rendering as this desk's and
then the pair explicitly: `省 مقاطعةٌ و县 قضاءٌ`. **The ledger cell is corrected in the same commit rather
than left to agree with the repaired body by luck** — it was a false statement about a served body at the
moment it was written, which is the class four of this edition's gates have now found.

## 3. THE OTHER ELEVEN

| # | defect | repair |
|---|---|---|
| 3 | `مؤرَّخةٌ **السابعَ والعشرين**` — an accusative date with no governor at all | `مؤرَّخةٌ في **السابعِ والعشرين**` |
| 4 | `ومُعامِلُه مدرسة` — `مُعامِل` is a coefficient, not an operand, and the tanwin was missing where the body vocalises everywhere else | `ومَوضوعُه مدرسةٌ` |
| 5 | the same word in the annotation, `مُعامِلُ الساعةِ` | `مَوضوعُ الساعةِ` |
| 6 | `وشيءٌ مِمّا قُرئ اليومَ لا يقول` — the English *nothing read today says* carried into Arabic as an indefinite subject under a negated verb | `وليس في ما قُرئ اليومَ ما يقول` |
| 7 | the same calque in the annotation, `لأنّ شيئًا مِمّا قُرئ اليومَ لا يقول` | `لأنّ ما قُرئ اليومَ لا يذكُر` |
| 8 | `تُخبِر بأيٍّ منها أيٌّ` — *reports which is which*, word for word, and not Arabic | `تنسُب كلَّ عرضٍ إلى وثيقتِه` |
| 9 | `من حيثُ المبدأ` at the first occurrence and `من حيثُ المبدأِ` at the second — the hedge the piece carries TWICE because the register carries 原则上 twice, vocalised two ways | both `المبدأِ` |
| 10 | 双一流 rendered as *الصنفَين الأوّلَين* with **no register token beside it**, the only rendering in the body of a register's coined label with nothing to check it against | `جامعاتِ 双一流، أي *الصنفَين الأوّلَين* بصيغةِ هذا المكتب` |
| 11 | `وجملتُها هي تَحصُر` — an emphatic pronoun standing between subject and verb | `وجملتُها نفسُها تَحصُر` |
| 12 | the same shape in the annotation, `وتحمل نطاقَها هي في جملتِها هي` | `وتحمل نطاقَها في جملتِها نفسِها` |
| 13 | `ويُخبَر به على ما تقوله الصفحاتُ إنّه هو` | `ويُخبَر به بالصفةِ التي تذكُرها له الصفحاتُ` |

**Six of the thirteen are one class — an English construction wearing Arabic words** (1, 6, 7, 8, 11, 12) —
and two of those six are in the **annotation**, which is served bytes and is the channel this operation has
twice found exempted by habit (the 2026-11-30 Uruguay diacritics, the 2026-12-02 GCC quotation marks).
*The gate read the annotation as prose and not as metadata, which is the only reading under which those two
are defects at all.*

## 4. THE STRUCTURAL CHECKS — ALL COUNTED, NONE READ

Run before the repairs and again after them; identical both times except the word count.

| check | reading |
|---|---|
| Arabic inside guillemets, body | **0** — the 2026-12-02 GCC class and this morning's row 7, met for the third time in six days and the FIRST time before a gate had to find it |
| guillemets anywhere in the file, annotation included | **0** |
| straight double quotes, body | **0** |
| question marks, Arabic `؟` and Latin `?` | **0 and 0** |
| exclamation marks | **0** |
| Arabic-Indic digits | **0** — the house sets Western digits in Arabic bodies |
| Latin letter runs, body | **0** |
| dek code points | **163** against `z.string().max(200)` |
| title code points | **52** |
| body words | **1,165** after the repairs, 1,129 before |
| numeral gender, every counted noun in the body | **17 of 17 correct** — أربعةُ شروطٍ, ثلاثُ وزاراتٍ, ثلاثةَ أسبابٍ, أربعةُ تواريخَ, ثماني مرّاتٍ, المطالبِ الأساسيّةِ الثمانية, and eleven more |
| Chinese spans, body, against the raw decoded bytes of the three registers | **24 of 24 present, 0 absent** |
| Chinese spans, annotation, same | **64 of 64 present, 0 absent** |
| `qa_pair_frontmatter` | **CLEAN**, held pieces included |
| `qa_register_shape` | **CLEAN** |

## 5. AND THE SWEEP THAT RETURNED ZERO WAS BLIND TO THREE TOKENS IT NEVER ASKED ABOUT

The span sweep's pattern requires **two or more** CJK characters, so the body's three **single-character**
tokens — 省, 县 and 等 — were outside its population from the first run, in both editions, and *the «0
absent» it printed was never a statement about them.* Checked by hand against the same raw bytes: 省 occurs
16 / 9 / 6 times across the three documents, 县 5 / 16 / 4, 等 20 / 16 / 4. All present; the finding is the
blindness and not a defect.

**This is ruling #163 inside this operation's own instrument for the second time this week** — an
instrument's silence about a property it does not extract is not evidence the property is absent — and it
matters here because 等 is **the piece's entire argument**: the residue clause that makes four a count of
what is named rather than a closed set. *The sweep that was built to protect the quoted Chinese could not
see the one character the title rests on.* Handed to the Verifier at cell 6 and to the daily run as an
instrument note, not repaired here: widening the pattern to single characters is a change to a measurement
whose two editions must be swept identically, and a content run does not re-tune an instrument mid-piece.

## 6. WHAT THIS GATE DELIBERATELY DID NOT DO

**It did not re-verify the figures, the token counts or the quoted spans against the registers.** That is
cell 6's work and it must be a different run (2026-09-06). **This row's cells 1 to 5 were all run by one
desk**, exactly as row 7's were, so this gate's independence is confined to the Arabic as Arabic — and the
thirteen repairs above are what that narrow independence was worth. The defect in §1 is a composition
defect and would have survived any number of re-readings of the English.

**It left the rendering `الوَحَداتِ الثلاث` for 三统一 standing**, considered and kept: `وَحْدة` carries
*unity* as well as *unit*, the register's own token sits beside it, and the rendering is now declared as
this desk's. A better coinage is a matter for the weekly review and not for a repair at cell 5.
