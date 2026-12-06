# Arabic Editor's gate — `2026-12-06-hunan-idle-campuses-eight-afterlives` · cell 5 · 2026-12-06

**PASS, with ONE correction applied in-run, and the rendering list settled here rather than deferred.**
Composition at `content-drafts/drafts/…-ar.md`, 1,187 words, `title 29/100 · dek 165/200`.

---

## THE CLASS THIS EDITION KEEPS MEETING, AND THIS PIECE HAS ZERO INSTANCES OF IT

The GCC row was caught five ways and the China summary eleven, always the same defect: **a quotation mark
around text no register wrote.** So the gate's first act was to classify **every guillemet span in the
file by script**, which is the one test that decides the question mechanically.

| | spans | Chinese | **containing any Arabic** | other |
|---|---|---|---|---|
| body | 21 | **21** | **0** | 0 |
| annotation | 22 | **22** | **0** | 0 |

**Forty-three guillemet spans and not one contains a single Arabic character.** In this piece the
guillemets are the register's Chinese and nothing else; every Arabic sentence stands outside them, in this
publication's own voice, where #141 can govern it. *The class is not avoided by care here but by a
structure: on a Chinese-only host, an Arabic word inside guillemets is detectable by codepoint, so what bit
the GCC row five times cannot hide in this edition.*

**And the CJK side was checked against the registers rather than trusted from the English:** **100 CJK runs
in the file, and exactly FIVE are absent from both registers** — 厅长, 主任, 部长, 书记 and
湘教发〔2019〕49号. **Every one of the five is a span the annotation itself ASSERTS occurs zero times**, four
as person-title needles proving no individual is named and the fifth as a document the clean-up does not
list. *An asserted absence is the only kind of absent span a piece on this host may carry, and the check
tells them apart by reading the claim rather than the span.*

---

## CORRECTION 1, APPLIED — A DOCUMENT USES ONE NUMERAL SYSTEM

The composition carried **28 Western digits and 8 Arabic-Indic**, the latter as the eight ordinals labelling
the table of modes. **Mixed inside one document, which no served piece of this corpus does.**

The convention was **measured, not assumed**, over every served Arabic body:

- **62 served Arabic bodies: 9,626 Western digits and 243 Arabic-Indic.**
- **59 of the 62 are Western-only.**
- Two use Arabic-Indic almost exclusively and consistently — `2026-07-07-india-parakh-hpc` (4 Western,
  114 Indic) and `2026-07-07-singapore-psle-sbb` (3, 127). **A whole-document choice, honoured in both.**
- The third, `2026-07-07-netherlands-doorstroomtoets`, carries exactly two, and they are **`كيوريتد ٤١` in
  a hero still's caption** — a serial number in a caption convention, **not a defect, and this gate
  declines to report it as one.**

So the corpus rule is not *Western digits* but **one system per document**. The eight ordinals are now
`1`–`8`, matching this piece's own 28 figures and its English twin's labels for the same rows.

---

## THE #141 RENDERING LIST, SETTLED

**This is the first piece in the pipeline with NO authorised Arabic name available to it at all.** Both
registers are provincial, `jyt.hunan.gov.cn` publishes in no language but Chinese, and **the national
ministry is not cited here** — so unlike the kindergarten row this piece cannot even borrow
«وزارة التربية والتعليم بجمهورية الصين الشعبية» from `ar.moe.gov.cn`. Every Arabic proper noun in it is
this publication's own, and #141 governs all of them without exception.

| Chinese | this publication's rendering | in body | settled on |
|---|---|---|---|
| 湖南省 | مقاطعة هونان | yes | the transliteration already used by the two China rows of this edition |
| 湖南省教育厅 | دائرة التربية والتعليم في مقاطعة هونان | yes | *دائرة* and not *وزارة*: the body is provincial, and a reader must not be able to mistake it for a ministry |
| 盘活利用 | إعادة التشغيل والانتفاع | yes | **the piece's central verb, and it has no settled Arabic term.** A two-word rendering is taken because the compound is two acts — putting the asset back to work, and drawing a use from it — and one Arabic word for it would choose a half |
| 希望小学 | مدارس الأمل الابتدائيّة | yes | a programme name rendered literally, **with the body stating its own register was not read** |
| 审计部门 | ديوانُ الحسابات | yes | the standing Arabic institutional term, in preference to a literal *قسم التدقيق* |
| 共青团 | رابطةُ الشباب الشيوعيّة | yes | named in full once, because the abbreviation names nothing to an Arabic reader |

*Three of the six reported absent on this gate's first search and all three are present: the search matched
undiacriticised forms against a body that inflects — ديوانُ, رابطةُ. **The instrument was the defect, which
is the third time in one evening**, and the lesson is narrow and repeatable: a search for an Arabic term in
composed Arabic must match the stem, because the composition declines the word and a dictionary form is not
what lands on the page.*

---

## WHAT THIS GATE CHECKED AND FOUND CLEAN

- **Cell 3's correction 1 inherited as a RULE, not as a repair.** A quoted register string under ten
  characters goes **bare**, because `qa_citation_identity` matches 10–260 characters and guillemets hit the
  same floor as straight quotes. **Result: 19 tokens extracted, 0 that no register serves.** The eight
  clause names, D级危房, 迎峰、达峰、过峰, 经省人民政府同意, 利用3年左右的时间, 应用尽用 and
  充分征求有关意见后 all stand without guillemets.
- **No controlled-vocabulary entry is owed.** `China`, `Asia`, `Both`, `government-led programs`, `access`
  and `enrolment` are all already in `web/src/lib/i18n-geo.ts`. *The Iraq row of 12-02 red `qa_ar_language`
  at cell 8 on exactly this, so it is checked at cell 5 now and not discovered at the flip.*
- **All nine twin frontmatter fields identical**, and **rails identical at four in both editions**, as the
  twin limb requires.
- **No figure is composed and no rate exists to compose.** Zero `%`, zero مليون, zero ألف in the body; the
  only quantities are the register's own dates, byte counts and the second register's four stated totals.
- **The hedges survive composition**, each checked in the Arabic rather than assumed from the English: the
  stated cause carries its stated absence of data; four `等` lists read as open; 希望小学, 增减挂钩, the
  state-asset disposal process and 全国农村集体资产监督管理平台 are each named as **not read**; no outcome is
  claimed; the peak is quoted and **not placed**; and the document's own 发文日期 is set against the
  eleven-day-earlier date in its URL path.
- **The furniture finding survives too**, in the Arabic's own words: 九部门 occurs four times and all four
  are title or breadcrumb, while the notice's 3,925-character body states it zero times — so the Arabic also
  takes the nine from the signature block and says so.

---

## WHAT CELL 6 INHERITS, AND THE INDEPENDENCE QUESTION IS NAMED IN WRITING

**Cells 1 through 5 of this row were all run by one desk in one run.** The 2026-09-06 rule binds the
verifier to a different *run*, and that rule is the only independence this piece will get — **so cell 6
must spend it on the central claim and not on the periphery.** The kindergarten row's cell 6 did exactly
that eleven hours ago and returned FAIL WITH ITEMS on the piece's own superlative.

**The three things cell 6 should attack first, in this order:**

1. **The eight.** Enumerated from clause numbers 五–十二 because the notice states no total. Cell 3 derived
   it twice and the first route returned `0 of 8` — an artefact of this host serving its whole body in one
   element node. **A third route is cheap and the count is the spine.**
2. **The nine welfare uses.** Cell 3's first count said **10** and was wrong, because
   乡村全民健身中心（站、点） carries a `、` inside its own parentheses. *A cell that re-derives this must
   respect bracket depth or it will reproduce the error and call it a confirmation.*
3. **The three money clauses, and that NO amount exists.** Cell 3's needle found `100%` and `50%` which are
   `width:` declarations in a `<style>` block. **Verify against prose, not bytes.**

**And one bill is already known: the flip cost.** It is not measured yet and cell 6 should measure it, as
the kindergarten row's did — the annotation quantities owing provenance, counted against the **served body**
and not against this draft file, the 12-02 lesson. Both of this piece's registers were swept into
`agents/stats/claim-registers.json` and `citation-identity.json` by the kindergarten row's cell 7 this
evening, so the archive halves of the bill may already be paid; **that must be read from the registers and
not assumed from this sentence.**
