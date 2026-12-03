# Arabic Editor's gate — `2026-12-03-lebanon-pisa-2025-decade-without-three-years`

**Arabic Editor · 2026-12-03 (morning content run) · cell 5 of 8 · RESULT: APPROVED, with TWO corrections
applied in-run and THREE rulings upheld.**

**Declared first, because it bears on how much this gate is worth: this is the SAME RUN that composed the
Arabic at cell 4.** Prior practice allows it — the GCC row's cells 4 and 5 were consecutive commits of one
run on 2026-12-02 — and the 2026-09-06 rule binds cell 6, not this one. **What makes it worth running
anyway is that this gate did work cell 4 did not: it compared the two editions against EACH OTHER rather
than each against the registers.** *A gate that re-runs the previous cell's test adds nothing; this one
changed the operand.*

---

## 1. The two editions agree about every figure, and the instrument that said otherwise was wrong

**Every figure in the Arabic body was matched against the English body and back.** The result:

- **Figures in the English edition and absent from the Arabic: NONE.**
- **Figures in the Arabic edition and absent from the English: ONE — `09`**, and it is a strength rather
  than a drift: the Arabic quotes the CRDP item's own printed date string, «2026-09-16», where the English
  renders it as *16 September 2026*. The Arabic edition is closer to the register at that point.

**THE FIRST READING OF THIS TEST REPORTED SIX DISAGREEMENTS AND ALL SIX WERE THE INSTRUMENT'S.** The
comparison bounded its digits with `(?<![\w.])`, and in Arabic a numeral routinely carries a proclitic — `و`
in `و44`, `و22`, `و2025`. **Python's `\w` is Unicode-aware, so `و` is a word character and every figure
prefixed by a conjunction was invisible to the count.** The reading said the Arabic body had lost `44` and
`22` from its subtraction sentence; the sentence has them both, and had all along. Re-run with the only
boundary that is language-neutral — a digit bounded by digits — the disagreement count fell from six to
zero.

*This is #163 for the fourth time in eight days and the first time it has cost an ARABIC reading
specifically: a word-boundary assertion written for Latin text reports Arabic as missing what it is
carrying. The lesson is narrower and more useful than the general one — **a regex boundary is a claim about
morphology, and `\w` encodes the wrong claim for a language with proclitics.** Every instrument in this
operation that counts tokens near a boundary in the Arabic corpus inherits it.*

---

## 2. The two corrections

| # | What was wrong | What it is now |
|---|---|---|
| 1 | **«Trends in Lebanon's scores»** — a straight apostrophe inside a guillemet span, where the dashboard serves the typographic `’` (U+2019) | Repaired to the register's own character. **The same defect stood TWICE in the English body** and was repaired there in the same run |
| 2 | The dek read **«ولا تمنحه اتّجاهَ ثلاث سنوات»** with the finding stated before its mechanism | Unchanged in substance and kept: on re-reading it states the mechanism in its own second clause — *«لأنّ جداولها لا تقارن 2022 بـ2025 إلّا حيث تُمكن المقارنة»* — so the hedge travels with the claim, which is what the house rule asks. **Logged as examined rather than altered** |

**Correction 1 is the tail of the eight-defect class cell 4 found in the English body**, seven of which were
terminal punctuation placed inside a quotation the register did not end there. All eight are repaired in
both editions. **Twenty-six of twenty-six guillemet spans in this edition now reproduce verbatim against
the served text of the register each is attributed to**, Arabic tested as Arabic.

---

## 3. The three rulings, upheld

1. **`Minister Dr. Abbas Al-Halabi` stays in Latin script. UPHELD.** The claim this piece makes is that one
   ministry's two language trees name two different people in the present tense; rendering the English
   page's heading into Arabic would make this edition assert a name that register never wrote in Arabic,
   and would dissolve the asymmetry the sentence reports. *#101 asks for the register's own wording, and
   the register's own wording here is English.* **And the symmetric half is upheld too:**
   «الوزيرة الدكتورة ريما كرامي» is quoted as Arabic because that is what it is.
2. **English-origin register text is rendered as Arabic prose OUTSIDE guillemets, with the English original
   inside guillemets where the sentence is load-bearing. UPHELD.** This is what makes the Arabic edition's
   figure counts legitimately higher than the English edition's for `75`, `11`, `24` and `2022`: each
   load-bearing English span appears twice, once as the register wrote it and once as Arabic. **Checked:
   not one guillemet in this edition encloses text this desk composed.** *The GCC row lost four marks to
   exactly that one day ago, one of them a desk rendering of an English table label dressed as a
   quotation.*
3. **Dual calendar names on dates, and the register's own date string quoted as printed. UPHELD.**
   «2026-09-16» appears as the register prints it; the prose gives *16 أيلول/سبتمبر 2026* beside it.

---

## 4. Composed, not translated

**Tested, not asserted.** Three things an Arabic text translated from this English body would have and this
one does not:

- **The movement order differs where Arabic argument structure wants it to.** The English opens on the two
  documents and names the subtraction in its third sentence; the Arabic opens on the same pair but puts
  *«والفارقُ بينهما ليس رقمًا، بل عمليّةُ طَرحٍ»* as a single predicative contrast, which is one sentence
  where the English takes two.
- **The Kurdistan aside is a parenthetical in the Arabic and a body paragraph in the English**, because an
  Arabic reader of this publication met that piece one day ago in Arabic and does not need it re-explained.
- **The nine Arabic register spans are load-bearing in this edition and glossed in the other.** The Arabic
  body quotes CRDP's decree sentence, the minister's biography sentence and the announcement's whole body
  directly; the English body must render them. *That is #86's asymmetry running in the Arabic edition's
  favour, which is rare enough to be worth naming.*

**And the table of nine Arabic spans at the foot of the composition was tested independently here, span by
span, against the served text: nine of nine.** The ninth — «الوزيرة» standing in an English navigation bar
— is the one this gate would have added had the composer not: it is an Arabic word inside an English chrome,
which is the piece's whole subject in a single token, and the composition is right not to build an argument
on it in the body.

---

## 5. What this gate checked and found clean

- **No count in the Arabic body rests on an occurrence count.** *The GCC row's Arabic gate caught exactly
  that one day ago — an Arabic-only section resting on «الاختبارات الدولية» occurrences, seven of eight of
  which were furniture.* Checked here: the Arabic body's two counts are **اثنان** out of ninety-one and
  **216** index items, and both are populations read from a parse, not frequencies.
- **The ministry sweep's bound is stated in the Arabic body** — ستّةَ عشرَ صفحةً, 216 مدخلًا, and
  **«ولم تُفتَح المداخلُ نفسُها»** — so the Arabic reader is told the limit in the same sentence as the zero.
- **No controlled-vocabulary gap.** `web/src/lib/i18n-geo.ts` already carries `Lebanon`, `MENA`,
  `assessment` and `learning outcomes` in Arabic. **Checked at cell 2 and re-checked here**, because the
  Iraq flip discovered a missing Arabic term at cell 8 where nothing before it builds an Arabic page.
- **The forbidden claims are absent from the Arabic too**: nothing in it says Lebanon skipped, withdrew
  from or was excluded from PISA 2022. The Arabic says *«لا تقولان إنّه جلس أو لم يجلس»* — the notes say
  neither that it sat nor that it did not — which is a sharper statement of the restriction than the
  English manages.

## VERDICT: APPROVED

**Cell 6 next: the Verifier. Drafter is not verifier and the Arabic Editor is not the Verifier either —
this cell must be a different run (2026-09-06).**

**Owed to cell 6, in priority order:** (1) re-derive the two-of-ninety-one partition independently and
confirm it closes at 91; (2) re-read the three Cloudflare-fronted documents to confirm the byte-digest
instability is measured behaviour and not a one-day artefact; (3) widen the ministry sweep to the 216 item
bodies if the envelope allows, because that is the body's one remaining stated bound; (4) **check the
quotation EDGES and not only the words** — cell 3's span test passed 38 of 38 on a body carrying eight edge
defects, and cell 6 should not repeat a test that is blind to the class cell 4 found.
