# Editor's five-test verdict — `2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty` · cell 3 · 2026-12-06

**PASS, with FOUR corrections applied in-run and ONE request to the drafter declined.** The draft is at
`content-drafts/drafts/2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty.md`; brief at
`content-drafts/briefs/…-brief.md`; recon at
`content-drafts/recon/2026-12-06-ed07-hunan-affordable-kindergarten-instrument.md`.

**The spine was re-derived at this cell by an instrument that shares no step with the drafter's, and it
holds in every particular — plus one more.** The drafter flattened the whole page to a character stream
and took each point value from a lookahead; this cell read the page's own **`<tr>` and `<td>` structure**,
so every point value came out of **its own table cell** and every item number out of the cell that carries
it. The page serves 65 table rows and 265 cells.

| What the body claims | Drafter's route | Editor's route | Verdict |
|---|---|---|---|
| Part One holds **14** items, 1–14, no gap | flattened-text enumeration | item numbers read from their own cells | **14, identical** |
| under **six** headings, 1/7/2/2/1/1 | same | six heading cells read in order: 方向正确, 资质完备, 队伍稳定, 办园规范, 保教科学, 收费合理 | **identical** |
| Part Two holds **31** scored items | same | 31 rows carrying an item number | **31, identical** |
| whose values sum to **100** | parsed, **two values repaired by hand** | each value read from its own 分值 cell | **100, identical — AND THE TWO REPAIRS ARE CONFIRMED**, items 8 and 19 at 3 and 4 |
| five categories at **2 / 15 / 15 / 34 / 34** | heading cells | heading cells | **identical** |
| **12** items are all-or-nothing, worth **44** | `记0分` over flattened text | `记0分` over joined row cells | **12 and 44, identical**, and **11 carry 本项记0分 while item 6 alone does not** |
| the national annex holds **48** review points | 73 paragraphs − 5 headers − 20 labels | **16 table rows × 3 columns; the last column holds 49 paragraphs, one of them the header 考查要点** | **48, identical, by a third route** |
| the national annex assigns **no marks** | regex over extracted text | regex over every `<w:t>` run in `word/document.xml` | **empty list, identical** |

**AND THE RE-DERIVATION PRODUCED A FACT STRONGER THAN THE ONE THE BODY PUBLISHES, WHICH IS CORRECTION 1.**
The body says the five category maxima sum to 100 and that the thirty-one item values also sum to 100.
**Each category's own items sum to its own stated maximum**, which the drafter never checked: 方向正确 item
1 = 2; 硬件达标 items 2–5 = 15; 队伍稳定 items 6–11 = 15; 办园规范 items 12–22 = 34; 保教科学 items 23–31
= 34. *That is not a third copy of the same sum — it is the annex proved internally consistent category by
category, which is what makes the twenty-point margin arithmetic safe to publish.* **Added to the body and
to the first source entry.**

**The national annex's own structure also turned out to BE the fifteen indicators**: 16 table rows, one
header and fifteen rows, one per key indicator B1–B15, with 20 A/B labels in the first two columns. Added
to the third source entry, because a count that falls out of a table's shape is cheaper for a reader to
check than a count made by subtracting headers from paragraphs.

---

## Test 1 — Is it true?

**Pass.** Every number in the body is now derived twice by instruments that share no step, and three of
them three times. The one figure that is *not* derived from a register is flagged in the body as this
publication's own: the subtraction. The document prints maxima and a pass mark and never prints 98, 85,
85, 70 or 66.

**CORRECTION 2, APPLIED.** The draft's §2 wrote *"A kindergarten that scored nothing at all for hardware,
and full marks everywhere else, would stand at eighty-five and be accredited."* Read strictly that is a
claim about a kindergarten, and no kindergarten has been observed. **The sentence is now about the
instrument**: what the score sheet permits, not what any provider has achieved. *The arithmetic of a
threshold is a property of the threshold; attaching it to a hypothetical kindergarten reads as a case
study and there is no case.*

**CORRECTION 3, APPLIED, AND IT IS THE ONE THIS CELL IS FOR.** The draft's §3 heading read *"And a third
of the hundred is not really a score"* and its text gave the figure as **forty-four**. **44 of 100 is not
a third, it is nearly a half** — the heading and the number beneath it disagreed, and the heading is the
part a reader scans. *The cause is visible: an earlier count found eleven items and the twelfth arrived
with the wording difference, so the heading was written against a smaller number and never re-read against
the one below it. #57 inside one section: the heading agreed with a previous version of itself rather than
with its own population.* Heading now reads *"And nearly half the hundred is not really a score"*.

**CORRECTION 4, APPLIED.** The draft said the staffing ratios item attributes its ratios to
《幼儿园教职工配备标准（暂行）》 without saying that this desk has not read that national standard. **Now
stated in the body and in the source entry.** *The piece reports that the provincial sheet cites a national
standard and makes no claim about what the standard contains, which is the same discipline the body already
applies to the Preschool Education Law two sections later — it was applied in one place and not the other.*

## Test 2 — Is it new?

**Pass, and the derivation is on the record.** `grep -l '^level: ECE$'` over
`web/src/content/articles/` returns **no files** across a 66-file corpus reading 57 `K-12` and 9 `Both`.
**This is the first piece this publication has ever filed at `level: ECE`**, which is a larger claim than
the brief set out to make and a smaller compliment than it sounds: it is a finding about this operation and
it is handed to the growth function of this run rather than written into the piece.

The pairing itself — a national guide that assigns no marks beside a province's hundred-point sheet — is
not, so far as either desk can establish, reported in English anywhere. **That is stated as a limit of this
desk's search and not as a claim about the literature.**

## Test 3 — Is it ours?

**Pass, without argument.** Non-profit private kindergartens; children aged three and over; three classes
and sixty children minimum; play as the basic activity; four square metres of outdoor space and ten
picture books per child; a ban on 小学化. This is Madār's masthead subject, and the corpus had never
carried a piece filed under it.

## Test 4 — Is it fair?

**Pass, and this test did the most work.** The edition's scope rule forbids a posture on the political
system, and the draft had two places where a posture could have entered.

1. **The 硬件 category against the national principle.** The body quotes
   `切实扭转"重结果轻过程、重硬件轻内涵、重他评轻自评"等倾向` and then refuses the inference, on
   arithmetic rather than on diplomacy: 办园规范 and 保教科学 are **68 of 100** between them, and the
   guide's own 环境创设 carries 空间设施 as one of its two indicators. **The Editor tested whether that
   paragraph reads as a retraction and finds that it does not** — it ends on a division of labour, which is
   a description. *Had it ended on "so there is no contradiction" it would have been a denial of a charge
   nobody made, and it would have been returned.*
2. **方向正确 and Part One item 1.** Reported once each, in the register's own words, as what the
   instrument contains. **No adjective, no comparison to any other system.** The Editor checked both
   mentions and removed nothing, because nothing needed removing.

**And the piece names no person, which the brief settled at cell 0 and this cell affirms.** The instrument
is signed by three departments and the guide by a ministry. The province's leadership page carries a named
official with post, rank and portfolio and **he is not cited**, because he is a liaison for colleges and
has nothing to do with this instrument. *A standing condition met by quoting an unrelated name off a
leadership page is the condition defeated. Named institutions with a document number, a unified
registration number, a signing date and a stated expiry are not an unattributable register.*

## Test 5 — Does it carry its hedges?

**Pass.** Checked one by one:

- The subtraction is labelled as this publication's at its first appearance and the label governs all five
  figures.
- The 2019 predecessor: reported as revised, never as compared, with the search that failed named.
- The Preschool Education Law: not read, and the 552-byte shell is in the body.
- No accreditation count, no enrolment figure, no fee — and the blank form is named as a blank form.
- The national annex's empty list is bounded by what was searched **and by a control**: the same needle
  over the provincial annex fires on all thirty-one items. *Without the control the sentence is #166's
  forbidden shape — a zero that is a claim about its own needle.*
- Extracted-character counts are attributed to the reader that made them, because the two readings of this
  document are byte-identical and the character counts are not.
- Every date comes from a register field; **none from a URL path**, under the recon's §4 rule measured on
  two of two documents.

---

## THE REQUEST THE EDITOR DECLINED

The hand-off offered to cut the closing paragraph about idle rural campuses to bring the body nearer the
brief's 900–1,300 words. **Declined, and the overrun is taken instead: 1,717 words, 417 over.**

The reason is not indulgence. **That paragraph is the only place in the piece where the instrument meets a
demand**, and it meets it from a second first-party document issued by the same department three months
earlier, already read and byte-identical to a prior reading. Cutting it would leave a piece that describes
a test and never says what the test is for. *The Verifier's 146-word overrun was taken on the Brunei piece
for the same reason and recorded as a choice; this is the second time this operation has bought a
correction or a finding with an envelope rather than cutting it to fit, and both times the envelope was the
cheaper thing.*

**What the Editor did cut: nothing.** The four corrections above add words rather than remove them, and the
measurement was TAKEN rather than estimated: the served body — everything after the frontmatter and before
the hand-off separator, which is not served — is **1,831 words**, which is **531 over** the brief's ceiling
and 114 more than the draft handed over. *The Editor's first draft of this paragraph wrote 1,730 from an
estimate of what four corrections cost; the number was then measured and is 101 higher. A word count is a
measurement and this one had stopped being taken inside the same cell that was correcting somebody else for
the same class of error.* The Editor owns the figure and the overrun.

---

## WHAT CELL 4 INHERITS, AND THE ARABIC SIDE'S BILL IS NAMED HERE

**The 2026-11-29 recon §6.3 asymmetry binds this piece and not the two held China rows.** `jyt.hunan.gov.cn`
publishes in **no language but Chinese** — `en.`, `ar.` and `english.` subdomains all return 000 and the
front page contains zero occurrences of `English` or `/ar/`. The national ministry does serve
`ar.moe.gov.cn`, so **the Arabic edition may quote the ministry's own Arabic name and must compose
everything else**:

- **AUTHORISED, from `ar.moe.gov.cn`**, already used by the penalties row at cell 4: the ministry's own
  Arabic name «وزارة التربية والتعليم بجمهورية الصين الشعبية».
- **THIS PUBLICATION'S OWN, and #141 governs every one:** 湖南省 the province; 湖南省教育厅,
  湖南省财政厅 and 湖南省发展和改革委员会 the three departments; 普惠性民办幼儿园 the instrument's own
  term for what it accredits; and the two document titles. **No Hunan register authorises any of them.**
- **The Arabic Editor's gate at cell 5 owns that list** and the gate is the place it is settled, not cell 4.

**Cell 4 must also carry the Chinese strings.** The body's evidence is quoted text, and an Arabic
composition that paraphrases the quotations instead of carrying them would be a different piece. *The
guillemet discipline bit this edition's Arabic five ways on the GCC row and eleven ways on the China
summary: a quotation mark around text no register wrote is the class, and here the registers wrote Chinese.*

**The rails are unchanged from cell 1 and were re-counted at this cell:** bahrain-bqa-five-cycles 6 (decline),
bahrain-bqa-public-grades 4 (room 2), oman-school-performance-ratings 6 (decline), rwanda-teacher-certification
5 (room 1), morocco-ecoles-pionnieres 2 (room 4) — **identical in EN and AR, as the twin limb requires, and
not one of them is a permissible target of any of the four held rows.** *This cell spent no slot any held
row needs, and writes that down, because the gate that would catch the mistake reds at the flip.*
