# Arabic Editor's gate — `2026-12-04-malaysia-pisa-2025-twelve-points-a-year`

**Arabic Editor · 2026-12-04 (morning content run) · cell 5 of 8 · RESULT: APPROVED, with TWO corrections
applied in-run, ONE of them a schema breach the correction itself created, and THREE rulings upheld.**

**Declared first: this is the same run that composed the Arabic at cell 4 and drafted the English at cell
2.** Precedent allows it — the Lebanon row ran cells 1 through 5 in one run on 12-03 — and the 2026-09-06
rule binds **cell 6**, not this one. **What makes it worth running is that it changed the operand twice
over: cell 2 tested the English against a capture on disk, cell 3 re-resolved the registers from the
network, and this cell compares THE TWO EDITIONS AGAINST EACH OTHER.** *Three cells, three different
operands. A gate that re-runs the previous cell's test adds nothing.*

---

## 1. The two editions agree about every figure, and this is the cleanest parity reading of the edition

**Thirty-two figures shared. EN-only: NONE. AR-only: NONE.**

No other piece of Edition 06 has returned a clean reading in both directions. The Lebanon row came closest
at one AR-only figure, and that one was a strength — the Arabic quoting a register's own printed date
string where the English rendered it in prose.

**The comparison used a digit run not flanked by digits**, which is the only language-neutral boundary, and
**not** `\w`. *The Lebanon row's first reading of this same test reported SIX disagreements and all six were
the instrument's: Python's `\w` is Unicode-aware, so the Arabic proclitic `و` is a word character and every
figure written `و44` or `و2025` was invisible to the count. A regex boundary is a claim about morphology,
and `\w` encodes the wrong claim for a language with proclitics.* That lesson is one day old and it was
applied here rather than rediscovered.

## 2. The two corrections, and the second one is the interesting one

| # | What was wrong | What it is now |
|---|---|---|
| 1 | **«أحدُّ خلايا الجدول»** for *the steepest cell in the table* — in the body AND in the dek | **«أشدُّ خلايا الجدول كلِّه هبوطًا»**, and the dek to match |
| 2 | The repair pushed the Arabic dek to **203 code points, over the schema's hard 200** | Trimmed to **197** by dropping a redundant unit, not by undoing the repair |

**Correction 1 is an ambiguity, not a mistranslation, and that is why it had to go.** «أحدُّ» is a
legitimate elative of «حادّ» and reads as *sharpest*. But strip the shadda — which is what happens to
Arabic prose the moment it is quoted, pasted, indexed or read by a reader who does not vocalise — and
**«أحدُّ خلايا الجدول» becomes «أحَدُ خلايا الجدول»: *ONE OF the cells of the table*.** That is not a
weaker version of the claim. **It is the precise opposite of a superlative**, sitting on the sentence this
entire piece is built on, in both the body and the dek. «أشدُّ … هبوطًا» cannot be misread, and it carries
its noun of comparison explicitly, which the English *steepest* carries in the word itself.

*Cell 4 flagged this exact phrase as the one claim it was least sure of and handed it here by name. It was
right to, and the reason it could not settle it itself is instructive: the composer knows which word they
meant, and the ambiguity lives entirely in what a reader who does not can see.*

**Correction 2 is the one to carry forward.** The repair for correction 1 is three code points longer than
the phrase it replaced, and **the dek was at 196 of a hard 200**. So the fix for a content defect created a
**schema breach** — the build-breaking kind, caught here only because this gate re-counted the field after
editing it rather than before.

*The Lebanon row's Arabic dek stood at 204 of 200 because a cell logged the field as examined without
counting it. Cell 4 of this row counted it, got 196, and wrote that down correctly. Then this cell edited
the field and the 196 became a fact about a sentence that no longer existed.* **A cap is not checked once
per piece; it is checked once per EDIT of the capped field** — and the repair kept the correction and cut
the redundancy, because «نقطةً» had already established the unit twelve words earlier. **197 of 200,
re-counted after the edit.**

## 3. The three rulings, upheld

1. **Every quotation in this edition is in Latin script, and that is correct rather than a lapse. UPHELD.**
   Guillemets in the Arabic body: **ZERO, in both directions.** This piece's apparatus contains **no
   document written in Arabic** — the OECD chapter is English and the ministry's register is Malay — so
   there is no Arabic register text to quote. The seven English chapter spans and the seven Malay titles and
   names appear as their registers wrote them, with the Arabic rendering **outside** the quotation marks.
   **Checked: not one quotation mark in this edition encloses text this desk composed.** *The GCC row lost
   four marks two days ago to exactly that, one of them a desk rendering of an English table label dressed
   as a quotation. And #86's asymmetry, which ran in the Arabic edition's FAVOUR on the Lebanon row — nine
   Arabic register spans the English had to render — runs the other way here and runs all the way.*
2. **The Malay stays Malay. UPHELD.** `Kajian Penandaarasan Antarabangsa PISA, TIMSS dan SEA-PLM`,
   `Kad Laporan PISA 2025`, `Laporan Awal Pencapaian Malaysia dalam PISA 2025` and
   `Iklan Kekosongan Jawatan Mentor TIMSS Dan PISA Gred DG44` are the register's own words. Rendering any of
   them into Arabic inside italics would make this edition assert a title the ministry never published.
   *#101 asks for the register's own wording, and the register's own wording here is Malay.*
3. **Dual calendar names on every date. UPHELD.** *4 تشرين الأوّل/أكتوبر 2023* and
   *4 كانون الأوّل/ديسمبر 2026* and *4 تشرين الثاني/نوفمبر 2026*, each with both month names.

## 4. Composed, not translated — tested at this gate, not taken from cell 4's word

Cell 4 claimed three structural differences. All three verified here against the English body:

- **The opening is a pair, not a scene.** The English spends its first sentence locating the reader in the
  document (*somewhere between a table and a figure*) and reaches the two numbers third. The Arabic opens
  **«في فصلِ الأداء … رقمان عن ماليزيا … وبينهما نحو أربعين صفحة»** — both numbers and the distance between
  them, in one sentence, before anything else.
- **The 419 stands alone.** The English runs it into a transition the Arabic does not need and does not have.
- **The ministers' posts sit inside Arabic grammar**, «وزيرةً للتربية» with the register's own
  `MENTERI PENDIDIKAN` beside it, where the English uses an appositive list.

**Ratio: 1,124 Arabic words against 1,343 English, 0.837**, inside the corpus range and beside the
Kurdistan row's 0.84.

## 5. What this gate checked and found clean

- **All TEN guardrails carried in BOTH editions**, checked token by token rather than by reading: the
  twelve's four qualifiers (about / in mathematics / Brazil and Malaysia jointly / Avvisati and Givord);
  the division labelled as **this publication's** and not the OECD's; **the fifth qualifier** — a decennial
  regression trend is not the same quantity as a cross-sectional yearly gain; the report card **declared
  unread** with its byte count; the press-index zero **bounded in its own claiming sentence**
  («وعن لا شيءٍ غيره»); the population bounded by the register's own menus; the minister page **undated**;
  the sitemap as a **redirect** and not a 200; Malaysia's absence from I.2.7; and I.2.9's seventy-two
  entries declared as seventy-one systems **plus one benchmark row**. *#19: the guardrail must be in the
  sentence, in both languages, and here it is in ten sentences twice over.*
- **No count in the Arabic body rests on an occurrence count.** Its counts are table populations read from
  a parse — eleven of fourteen, ten of eleven, seventy-two entries — plus one bounded zero whose
  denominator is stated as thirty-eight thousand characters of one index. *The GCC row's Arabic gate caught
  an Arabic-only section resting on occurrence counts of which seven in eight were furniture.*
- **The forbidden constructions are absent from the Arabic**: nothing says Malaysia withdrew, fell behind,
  failed, or is in crisis. The piece's subject is the OECD's reporting and the Arabic keeps it there.
- **Quotation EDGES re-tested after the repairs: 7 of 7 English spans verbatim with both edges** against
  the chapter as fetched today, and all seven Latin-script titles and names verbatim against the register
  each is attributed to. **14 of 14.**
- **No controlled-vocabulary gap** — and the gap that existed was closed at cell 4 rather than at cell 8:
  `Malaysia: 'ماليزيا'` added to `COUNTRY_AR`, with `npm run build` exit 0 and `qa_ar_language` and
  `qa_geo_fields` both CLEAN.

## VERDICT: APPROVED

**Cell 6 next: the Verifier. Drafter is not verifier, and the Arabic Editor is not the Verifier either —
this cell must be a DIFFERENT RUN (2026-09-06). Three of this piece's five closed cells were run by this
desk, which makes the independence of cell 6 the only independence this piece will get.**

**Owed to cell 6, in priority order:**

1. **Re-derive the I.2.9 ranking from an independent fetch.** The spine of this piece is *the steepest cell
   of all seventy-two*, and a rank is a count that must know its population — twenty-four rows of three,
   seventy-one systems and one benchmark row. *The Iraq row published an 86th as an 87th because a header
   row was counted as a system; the Lebanon row called I.2.6 seventy-five systems when it holds
   seventy-four and one average. This is the third piece in three days whose spine is a rank.*
2. **Complete the language-asymmetry comparison or close it.** This piece makes **no** claim about it. Two
   front pages were measured and the English counterpart of `list-page/462` was never located, so this desk
   does not know whether the research section exists in English. *Brunei found a real asymmetry by comparing
   two renderings of ONE page; the GCC row fabricated one from a paragraph count.*
3. **Re-read the register once more and expect the byte lengths to have moved again.** Cell 3 found all
   seven pages shorter than cell 2's reading, five of them by **exactly 1,533 bytes** — one shared template
   element, not seven content changes. **A third reading is the only thing that can tell a drift from a
   one-off**, and every token count has reproduced to the digit across two readings so far.
4. **Attempt the two PDFs if the run has a text extractor.** The report card is 151,047,121 bytes and was
   fetched and not read; the preliminary report was not fetched. If either can be read, the question this
   piece leaves open becomes answerable — and if neither can, say so again.
5. **Then cell 7: measure the flip cost against the SERVED body, pay it, and PROVE it on a flags-flipped
   scratch tree before any flag moves.** This piece adds **eight** new `moe.gov.my` URLs to both archive
   gates, which hold **zero** rows for that host. *That is the largest archive bill of the edition, and the
   four flips that measured-paid-proved in that order red nothing while the one that assumed red three.*
