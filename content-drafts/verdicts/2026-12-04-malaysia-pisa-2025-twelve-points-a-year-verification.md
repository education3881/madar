# Verification — `2026-12-04-malaysia-pisa-2025-twelve-points-a-year` · cell 6 of 8

**Verifier · 2026-12-04 (daily run) · RESULT: FAIL WITH ITEMS on the CENTRAL SUPERLATIVE, spine
otherwise confirmed; SEVEN corrections applied in-run and RE-VERIFIED PASS, with an EIGHTH carried to
cell 7 as a condition of the flip.**

**Drafter is not verifier and this is a different run (2026-09-06).** The piece was commissioned,
drafted, judged and composed in Arabic by the 2026-12-04 morning content run — **three of its five
closed cells by one desk**, which its own Arabic gate wrote down as the reason this cell is the only
independence the piece will get. Everything below was re-fetched and re-derived here, from this runner,
with nothing inherited from any earlier artefact except the URLs to open.

**The headline is that the spine held and its SCOPE did not.** Every figure in this piece reproduced,
including five register token counts to the digit. What failed is the sentence the whole piece is named
for: **both bodies claim the −62 is the steepest cell in Table I.2.9, and it is not** — it is the
steepest cell in that table's *mathematics column*, which is the claim the brief, the recon and the
English annotation all make correctly. A second finding is larger in its consequence and runs the other
way: **the ministry's document list is twenty-one documents and five of this cycle, not eight and two**,
so the piece understated the thing it was reporting.

---

## 1. The capture is the same document at an EIGHTH reading

Fetched here, archive wrapper unwrapped by hand: **http 200, wire transfer 279,017 bytes, 2,426,000
bytes after gzip decoding.** Fourteen `<table>` elements, and the identifiers map **contiguously** —
element *N−1* is Table I.2.N for N = 1…14, established here by taking each `<table>`'s byte offset and
its nearest preceding `Table I.2.N` label rather than by trusting the order.

**And the digest's operand needed naming (correction 6).** The annotation reads *"WIRE TRANSFER 279,017
bytes, 2,426,000 bytes AFTER gzip DECODING, byte sha256 e5a429b0…"*. Measured here:

| Operand | Bytes | sha256 |
|---|---|---|
| wire, still gzip-encoded | 279,017 | `853dbfa3c30fccb69b122c344a627b534cb75eccca1ae48bcfee2e69b3ebc2e4` |
| **decoded** | 2,426,000 | **`e5a429b011ff90e5676417dda3cf5358b2f72b940ee068fae3faa96a6f068a71`** |

The published digest is the **decoded** one and it reproduces exactly, for the eighth consecutive
reading. The sentence put it after two byte figures and named neither as its subject, and the wire
digest is a different value, so a reader checking the claim could check the wrong operand and conclude
the capture had moved. *This edition has spent a week learning to name the operand of a measurement —
the provenance bill against the served body and not the draft file, the length of a page at read time
and not in general. A digest is a measurement too.*

## 2. The spine, re-derived by a method that was not the drafting method

Cell 2 parsed rows. This cell parsed **I.2.9 in full as a three-systems-per-row grid** — the table's
header is `['', Science, Reading, Mathematics] × 3` — and then ranked each column independently over
the whole population, which is the one operation that can falsify a rank.

| Claim in the piece | Re-derived here | Verdict |
|---|---|---|
| I.2.9 holds 72 entries | 24 data rows × 3 = **72**, 72 distinct names | ✓ |
| 71 systems + 1 benchmark row | exactly one non-system: **`OECD average-35`** | ✓ |
| benchmark row reads −7, −27, −24 | `['OECD average-35', '-7', '-27', '-24']` | ✓ |
| Malaysia I.2.9 = −28, −34, −62 | `['Malaysia', '-28', '-34', '-62']` | ✓ |
| −62 is first in mathematics | **position 1 of 72, and the only −62 in that column** | ✓ |
| next are −54, −52, −46, −45, −45 | Norway* −54, Slovenia −52, Iceland −46, Germany −45, Finland −45 | ✓ exact |
| science −28 is **fourth** of 72 | position **4**; joint **3rd** by value, tied with Slovenia | ✓ |
| the words *joint third* are absent | 0 occurrences in either edition | ✓ |
| reading −34 is twenty-first | position **21** of 72 | ✓ |
| I.2.6 Malaysia = 3, 5, −11 | `['Malaysia', '3', '5', '-11']` | ✓ |
| I.2.1 science mean 419 | row `['419', 'Malaysia', …]` | ✓ |
| eleven of fourteen tables carry a per-system row | I.2.2 (8 rows), I.2.5 (4) and I.2.14 (49, a list of tables and figures) carry none | ✓ |
| Malaysia in ten of the eleven, absent from I.2.7 alone | present in I.2.1, 3, 4, 6, 8, 9, 10, 11, 12, 13; absent from I.2.7 | ✓ |
| I.2.7's ten rows, as declared | all ten verbatim, in the register's order | ✓ |
| two of three "fast" systems in I.2.7, neither "slow" one | Austria ✓, Scotland (UK) ✓, **Singapore absent**; Brazil and Malaysia absent | ✓ |
| nine quoted spans verbatim | **9 of 9**, both edges, against today's fetch | ✓ |

**The rank survived the one test that could have killed it.** The Iraq row published an 86th as an 87th
because a header row was counted as a system; here the population was declared before the rank was
taken, and the declaration is correct.

## 3. CORRECTION 1 — the central superlative names the wrong population, in BOTH editions

**What the bodies said.** EN: *"Malaysia's −62 in mathematics is the steepest cell in the table."*
AR: *«و−62 الماليزيّةُ في الرياضيّات هي أشدُّ خلايا الجدول كلِّه هبوطًا.»* — *the steepest-falling of
the whole table's cells.*

**What the table holds.** 72 entries × 3 domains = **216 figure cells.** The six steepest, any domain:

| Rank | System | Domain | Value |
|---|---|---|---|
| 1 | Iceland | reading | **−64** |
| 2 | Netherlands* | reading | **−62** |
| 2 | **Malaysia** | **mathematics** | **−62** |
| 4 | Slovenia | reading | −61 |
| 5 | Norway* | reading | −60 |
| 6 | Finland | reading | −55 |

So the claim fails twice over: **Iceland's reading cell is steeper**, and **the −62 is not even unique
in the table** — Netherlands*' reading is also −62. The true claim is the one every other artefact of
this piece makes: *the steepest cell in the table's mathematics column, first of seventy-two and the
only −62 there.*

**The Arabic is the more false of the two**, because it adds «كلِّه», *the whole table's*, turning an
ambiguous English scope into an explicit and wrong one. The two editions were composed independently
and reached the same error, which means it was in the claim handed to both and not in either rendering.

**Where the axis was dropped.** The brief says *"first of all 72 entries in that table"* with §2 item 2
scoping it to the mathematics cell; the recon's title says *"the steepest decade maths cell of all 72"*;
the English annotation says *"RANKED BY THE MATHEMATICS CELL, MALAYSIA'S '-62' IS THE STEEPEST OF ALL
SEVENTY-TWO"*. **Three artefacts name the ruler and both bodies dropped it.** That is 2026-09-13's
`annotation == sentence` in the direction where the annotation is *right*, and **#49's two scopes**: a
superlative carries a ruler and a horizon, the bodies kept the horizon (*the table*) and dropped the
ruler (*mathematics*), and a dropped ruler widens a superlative silently.

**And the Arabic gate came within one word of catching it.** Its hand-off asked cell 6 to judge *"whether
«أحدُّ خلايا الجدول» is the right superlative for the steepest cell in the table, or whether an Arabic
reader wants «أشدُّ» or a periphrasis"* — it flagged this exact clause as the one it was least sure of,
**and the uncertainty it declared was lexical when the defect was arithmetical.** Its own §5 lists ten
guardrails checked token by token, and the superlative's *population* is not one of them, while the same
gate's instruction to this cell names the spine correctly as *"the steepest cell of all seventy-two"*.
*A hand-off that flags its least-certain WORD can still carry a false SCOPE, because the doubt was about
rendering a claim whose truth nobody re-derived.*

**Repaired in four places**, both deks and both bodies, plus the two follow-on sentences carrying the
same scope (EN *"over ten years it falls further than anywhere else the table reaches"*, AR
*«وفي العشر تهبط هبوطًا لا يبلغه الجدولُ في أيّ موضعٍ آخر»*).

## 4. CORRECTION 2 — the register lists TWENTY-ONE documents, and five are this cycle's

**What the bodies said.** EN: *"Under it the ministry lists **eight** documents"*, then enumerates
**seven** — two of this cycle, a dashboard, two SEA-PLM 2024 reports, two TIMSS 2023 item analyses.
AR, composed independently: *«وتحته تُدرج الوزارةُ ثمانيَ وثائق، اثنتان منها من هذه الدورة»* — the same
eight and the same two. The annotation lists the same **seven** as *"the documents it lists"*.

**What `list-page/462` serves.** Re-fetched today, http 200: the Tajuk column carries **21 documents**,
all 21 in the served HTML and all 21 inside the **3,304 characters of extracted text the draft itself
reports**. Of them, **five are PISA 2025 documents** and **nine name PISA in some year**:

| | Document | |
|---|---|---|
| 1 | Kad Laporan PISA 2025 | *in the piece* |
| 2 | Laporan Awal Pencapaian Malaysia dalam PISA 2025 | *in the piece* |
| 3 | Dashboard IBe@M | *in the piece* |
| 4 | Buku Laporan Awal SEA-PLM 2024 | *in the piece* |
| 5 | Sorotan Utama SEA-PLM 2024 | *in the piece* |
| 6 | Laporan Analisis Item Matematik TIMSS 2023 | *in the piece* |
| 7 | Laporan Analisis Item Sains TIMSS 2023 | *in the piece* |
| 8 | Laporan Kebangsaan PISA 2022 | **unreported** |
| 9 | **Prep Kit Literasi Sains PISA 2025** | **unreported, and this cycle's** |
| 10 | **Prep Kit Literasi Matematik PISA 2025** | **unreported, and this cycle's** |
| 11 | **Prep Kit Literasi Bacaan PISA 2025** | **unreported, and this cycle's** |
| 12 | Laporan Awal Pencapaian Malaysia Dalam TIMSS 2023 versi Mac | **unreported** |
| 13 | Kad Laporan Pencapaian Malaysia Dalam TIMSS 2023 | **unreported** |
| 14 | Compendium of SEA-PLM Items (Matematik dan Bacaan) | **unreported** |
| 15 | SEA-PLM Compendium of Released Items | **unreported** |
| 16 | Laporan Kebangsaan PISA 2018 (Interaktif) | **unreported** |
| 17 | Laporan Analisis Item Matematik TIMSS 2019 | **unreported** |
| 18 | Laporan Analisis Item Sains TIMSS 2019 | **unreported** |
| 19 | Laporan Awal Pencapaian Malaysia Dalam PISA 2022 (Dengan Kemaskini Ralat) | **unreported** |
| 20 | Kad Laporan Pencapaian Malaysia Dalam PISA 2022 | **unreported** |
| 21 | Laporan Kebangsaan SEA-PLM 2019 (Interaktif) | **unreported** |

**The seven in the piece are rows 1 to 7.** The page renders through a client-side `dataTable` with a
page-length control, so a browser shows the first rows and the *bytes carry all twenty-one* — which is
the Georgia row's lesson at a different instrument: **a reading that stops where the rendering stops is
a claim about the rendering.**

**This correction makes the piece's own finding stronger, which is exactly why it is a correction and
not a trim.** The passage exists to answer *is the country silent too?* with *no*; the register answers
it five times for this cycle rather than twice, and keeps national reports for PISA 2022 and PISA 2018
besides. The piece was understating the thing it was reporting.

**The internal tell was there before any register was opened: the count said eight and the list said
seven.** #57 and #70 — a count beside an enumeration that does not match it is a defect in whichever one
you trust, and here neither was right.

## 5. CORRECTION 3 — I.2.3's subscales are misread by one column (English annotation only)

**What the annotation said.** *"I.2.3 '419' overall with the three competency subscales '419', '419' and
'420'."*

**What the row is.** `['Malaysia', '419', '419', '420', '415', 'eid', '', '']`, under a two-row header:

| Column | Header | Malaysia |
|---|---|---|
| 1 | Mean performance in science (overall science scale) | **419** |
| 2 | Explain Phenomena Scientifically | **419** |
| 3 | Evaluate Designs for Scientific Enquiry | **420** |
| 4 | Evaluate Scientific Information for Decision Making | **415** |
| 5–7 | relative strengths | `eid` |

So the three subscales are **419, 420 and 415**. The annotation **counted the overall column as a
subscale and dropped 415** — the lowest of Malaysia's four science figures — which narrows the apparent
subscale spread from 415–420 to 419–420 and leaves the entry internally redundant, an overall of 419
beside a "subscale" of 419.

**The control is this publication's own corpus.** The Brunei piece reads the same table correctly —
subscales 437, 442 and 432 against an overall of 439, which is columns 2–4 of row `['Brunei
Darussalam', '439', '437', '442', '432', …]`. **This operation has already read I.2.3 right once**, so
the mapping was available and was not consulted.

**And no second channel could have caught it: the Arabic carries no I.2.3 figure at all** — `I.2.3`,
`420` and `415` occur zero times in that edition. **#86 exactly**: a claim only one edition is capable
of making will read as though it had two channels. It also sits where #114 says the unwatched figures
are — printed in an annotation and in no body, so every body-scoped instrument this operation owns is
blind to it by construction.

## 6. CORRECTION 4 — "The chapter is a month old" is wrong by two months, in both editions

EN: *"The chapter is a month old."* AR: *«والفصلُ عمرُه شهر.»*

This publication's **served corpus states PISA 2025 was published on 8 September 2026 in twenty-six
places across Edition 06.** 8 September to 4 December is just under **three** months. What is a month
old is the **capture**, dated 4 November 2026 — which the very next sentence states correctly, and
correctly bounds (*"so the document was public by that date"*).

So the defect is one clause, its own correction sits in the sentence after it, and its cause is the #47
description-date axis: **an age was computed from the nearest number to hand rather than from the date
the corpus already owns.** Repaired in both editions by attaching the age to the capture and giving the
chapter its published date.

## 7. CORRECTION 5 — the prose enumeration is short by one, and the count is right

The annotation's count reproduces exactly, and its scoping is good work:

| Population | Occurrences of `Malaysia` |
|---|---|
| whole served document | **30** |
| outside the fourteen `<table>` elements | **9** |
| of those, the oecd.org site-wide country picker | **4** |
| **remaining, in chapter prose** | **5** |

The annotation says *"nine occurrences of the string, of which four are the oecd.org site-wide country
picker, the rest being the learning-gain passage above, two passages on computational problem solving and
one on material deprivation."* **That names four of the five.** The missing one is the gender passage:
*"Among countries and economies where the gender gap narrowed (i.e. in favour of boys), in Malaysia,
girls' performance did not change significantly while boys' increased."*

It is the substantive omission of the five — a Malaysia finding in the chapter's own prose — and it was
findable from the annotation's own arithmetic, since 9 − 4 = 5 and the list had four members. **#57's
limb 3: a count incremented beside a list that was not appended to.** Added to the annotation.

## 8. CORRECTION 6 — the digest's operand, named

See §1. The figure is right, reproduces for the eighth time, and now says which of the two byte counts
beside it that it is the digest of.

## 9. CORRECTION 7 — an Arabic gender determination with one channel and no declaration

The Arabic renders **DATUK SERI FADHLINA BINTI SIDEK** feminine — «وزيرتَها», «وزيرةً للتربية» — and
that determination is **read from the register and not from the name**: the register itself prints
**BINTI**, *daughter of*, a gendered element in the name as published. #86 clause 1 satisfied, and
satisfied on the evidence it demands.

**YB WONG KAH WOH is rendered masculine** — «نائبًا» — and the register carries **no gendered element
for him**: `YB` (*Yang Berhormat*) is ungendered, and the page's 2,464 characters carry no pronoun or
gendered title. So this is a determination made by one edition alone, about a real person, with nothing
on the other side capable of disagreeing — **the nineteen-of-forty-three shape that earned #86.** Clause
2 governs it: *where no register carries it, the construction cannot be declined, so the determination
is written down in the annotation as this edition's own, with its date.* **It was not written down
anywhere**, in the AR draft, the Arabic gate or the hand-off.

**AND IT COULD NOT BE APPLIED HERE, WHICH IS WORTH RECORDING RATHER THAN GLOSSING.** This edition's
`sources[]` **does not exist yet**: by this operation's convention the Arabic annotation is composed at
**cell 7**, when the pair is placed into the collection — the Lebanon row's AR draft carries no `sources:`
block either and its served file carries eight. So there is no annotation to declare it in, and the
correction is written into the AR draft's hand-off as a **binding condition on cell 7** instead of being
applied. *This cell's first draft of this section said "declared now in the Arabic annotation", which was
false about a file it had just read; seven corrections were applied in-run and this is the eighth, carried
forward.* **It is a condition of the flip, not a preference.**

*Arabic has no neutral agreement for «نائب» in this construction, so the edition cannot abstain — which
is why #86 asks for the declaration rather than the avoidance.*

## 10. CORRECTION 8 — a record, not a byte: the cell-2 vocabulary claim is false

The English hand-off's point 5 says `web/src/lib/i18n-geo.ts` *"already carries `Malaysia`, `Asia`,
`assessment` and `learning outcomes` in Arabic. **No new controlled-vocabulary entry is needed.**"*

`git log -S"Malaysia: '" -- web/src/lib/i18n-geo.ts` returns exactly one commit: **`7c0779f`, the cell 4
commit.** So the entry did not exist at cell 2, it was needed, and the Arabic gate's account — *"the gap
that existed was closed at cell 4 rather than at cell 8"* — is the true one. Two artefacts of this piece
disagree about whether a gap existed, and the one that acted is right.

**No served consequence**: the entry is on disk, `assessment` and `learning outcomes` were already there
from the Iraq flip, and cell 8 will build an Arabic page that resolves. What is wrong is the record, and
it is the record of the precise check the Iraq flip earned. *A check reported as run and passed, which
was run and failed and then fixed, reads identically to a check that was never needed.* Corrected in the
draft's hand-off.

## 11. What else was checked and found clean

- **Flag state** (#18): `approved: false` in both editions. Both slugs return **404** on the origin,
  confirmed by fetch — the piece is invisible as held pieces must be.
- **Schema caps, counted in code points and not estimated**, before and after repair — see §12.
- **`related:` rails, all six**, resolve to files that are `approved: true` in **both** editions:
  Brunei, Mongolia, Georgia, Iraq, Thailand, three-lists-of-risers. **The 2026-11-29 binding is
  honoured — every rail names a SHIPPED slug**, and the Lebanon slug, held at 7 of 8, is correctly
  absent.
- **Acronym evidence** (#101): every acronym-shaped token in the English body — PISA, OECD, TIMSS,
  SEA-PLM, DG44, PDF and the seven name-tokens — occurs in `sources[]`. No body expands a name its
  annotation does not carry; PISA, OECD, TIMSS and SEA-PLM are kept as acronyms throughout, which the
  ruling permits explicitly.
- **Editorial futures** (#117): none. Every dated claim in both bodies is a past or present reading —
  the vacancy of 4 October 2023, the capture of 4 November 2026, the register as read on 4 December
  2026. Nothing points past today.
- **Press-index bounded absence, re-measured and reproducing to the digit**: `PISA` **0**, `OECD` **0**,
  `TIMSS` **0** across **38,084** characters of extracted text, against controls `Kenyataan Media`
  **279** and `Pendidikan` **105** — the drafter recorded 38,062 / 279 / 105, so the two controls are
  identical and the character count differs by 22 in a page whose chrome length this piece already
  documents as varying at read time. **A zero with two controls that both reproduce exactly is a
  reading, not a broken fetch** (#163 satisfied in the affirmative).
- **The minister page**: both names and both posts present, `MENTERI PENDIDIKAN` twice, and **no date
  stamp** — the only years in its 2,464 characters are 2024 and 2026 and neither is a stamp. The
  Editor's standing condition is met the Mongolia and Kurdistan way: **met on the register, undated on
  the name.** No view on PISA or on any figure is attributed to either person, in either edition.
- **`sitemap.xml` is a 302, as the Editor's cell-3 correction says**: re-fetched here at **334 bytes**
  with `location: https://www.moe.gov.my/`. The honest reading is confirmed and the piece's population
  bound stands — the register declines to serve a sitemap, so the sweep is bounded by its own menus.
- **The two wrapper pages with hit counters were deliberately NOT re-fetched, and that is a finding
  about instruments rather than a gap.** The draft reports those counters at 1,286→1,287 and
  1,247→1,248, incremented by this publication's own second fetch. **A third fetch would move them
  again and could confirm nothing**, since the quoted value is changed by the act of quoting it. The
  piece already treats them as dated readings rather than quotations and rests no claim on them, so the
  correct verification of an observer-effect figure is to decline to repeat the observation and say so.
  *The report card's 151,047,121 bytes is likewise left as the drafter's dated reading: it is cited for
  a size, the body declares the document unread, and no figure in the piece comes from it.*
- **No occurrence count is load-bearing in either body.** Every count in the piece is a table
  population from a parse — eleven of fourteen, ten of eleven, seventy-two entries, 216 cells — plus
  one bounded zero whose denominator is stated. The GCC row's furniture defect cannot recur here.

## 12. Caps, re-counted after every repair

| | Title | Dek | Cap |
|---|---|---|---|
| EN before | 20 | 198 | 100 / 200 |
| AR before | 26 | 197 | 100 / 200 |
| **EN after repair** | **20** | **195** | ✓ |
| **AR after repair** | **26** | **187** | ✓ |

**Both deks were repaired and both got SHORTER** — EN 198 → 195, AR 197 → 187 — which is the only safe
direction at 198 of 200. **And the English one went the wrong way first:** naming the axis cost
characters, the first repair measured **199**, and it was replaced rather than kept, because a dek that
clears a hard cap by one code point is a dek nobody may ever edit again. *A repair to a capped field is
two operations, the edit and the measurement, and this run did them in that order twice.* The
Lebanon row reached this cell with an Arabic dek at 204 against a hard `z.string().max(200)` because
cell 5 logged the field as *examined* without counting it; here it is counted, in code points, on both
sides of every edit.

## RE-VERIFICATION after the seven applied corrections, the eighth carried to cell 7

Re-read both bodies and both annotations against the re-derived figures:

- The superlative now names its column in four places; **`steepest cell in the table` and
  «الجدول كلِّه» occur zero times** in either edition.
- The document list reads **twenty-one** and **five of this cycle** in both bodies and in the English
  annotation, with the three *Prep Kit* documents named.
- I.2.3's subscales read **419, 420, 415** with the overall named as the overall.
- The chapter's age is attached to the capture in both editions, and the chapter carries its published
  date of 8 September 2026.
- The prose enumeration names **five** passages for five occurrences.
- The digest names its operand, and the hand-off's vocabulary claim now matches git.
- **The gender determination is NOT yet declared** and cannot be until cell 7 composes the Arabic
  `sources[]`; it is written into the AR hand-off as a condition of the flip. See §9.
- Caps re-counted: EN 20 / 196, AR 26 / 193.
- All nine quoted spans re-tested after the edits: **9 of 9 verbatim, both edges.** No repair touched a
  quotation.

## VERDICT: FAIL WITH ITEMS → repaired in-run → **RE-VERIFIED PASS**

**Seven corrections applied here; the eighth — #86's gender declaration — is binding on cell 7, which is
where this edition's `sources[]` is first written.**

**The spine is confirmed**: 72 entries, 71 systems and one benchmark row; Malaysia's −62 first of
seventy-two in mathematics and the only −62 in that column; science fourth by position and joint third
by value with the ambiguity correctly refused; reading twenty-first; the five next-steepest exactly as
printed; ten of eleven tables and the absence from I.2.7; nine quoted spans verbatim; and five register
token counts reproducing to the digit from an independent fetch.

**What this cell changes is the scope of two claims and the size of a third.** The superlative was
widened by a dropped ruler; the register's list was read to the end of its first page; and the one
figure no second channel could see was off by a column.

**The lesson worth carrying is the Arabic gate's near-miss.** It asked this cell to judge the exact
clause that was wrong, and asked about the *word*. Three artefacts named the mathematics axis and the
two sentences that reach a reader did not, so the error was invisible to every check that compares the
editions with each other — **both editions were wrong in the same way, which is the one condition under
which parity is silent (#86, and parity is a floor).** The instrument that caught it was not a
comparison of our own bytes at all: it was ranking all 216 cells of somebody else's table.

**Cell 7 next: hero still, og card, pair placed HELD — and the flip cost MEASURED AGAINST THE SERVED
BODY, PAID AND PROVED on a flags-flipped scratch tree before the flag moves.** That order has gone four
for four in this edition and must go five for five. **This piece adds EIGHT new `moe.gov.my` URLs to
both archive gates**, which have **zero rows in either register today**, so `qa_claim_registers` and
`qa_citation_identity` will both move off the totals Lebanon's flip will set, and the scratch tree must
**predict the new totals rather than reuse them**. The ninth source, the OECD chapter, is already
covered at the archive address this piece cites and costs the gates nothing.

**Not a condition of the flip, and handed on rather than fixed here:** the eleven unreported documents
in §4 include national reports for **PISA 2022** and **PISA 2018** and a **PISA 2022 report card**, so
the register holds a published Malaysian reading of two earlier cycles. That is a candidate of its own —
*what a ministry published about the cycle before the one everybody is reading* — and it is not this
piece.

---

# CELL 7, by the same run — and it found three flip costs this edition had never priced

Cell 6 and cell 7 are different cells and not different runs; the rule that is structural is **drafter is
not verifier** (2026-09-06), which this run satisfies. Recorded here rather than in a separate file
because the second half of cell 7 is a measurement of the first half's own output.

**Done:** hero still drawn in the house style (pure line, one orange accent, no numerals and **no edition
ordinal in the `desc`** — the Georgia lesson, an ordinal is decided at cell 8 and an asset is finished at
cell 7); og card rendered at 1200×600 and **looked at** rather than assumed (2026-08-18); the pair placed
in the collection HELD; both slugs confirmed 404 on the origin.

**The bill, measured against the SERVED bodies and not the draft files: 169 annotation quantities in 74
distinct tokens, every one owing provenance — the largest this edition has measured.** Paid as 74
hand-written rows and proved on a flags-flipped tree at **`OK` / `CLEAN` 431 / `CLEAN` 305**, the totals
predicted with **both** held rows flipped, because Malaysia ships the day after Lebanon and will meet a
corpus that already contains it.

**#114's yield: 11 of the 74 are figures about education** — Table I.2.3's `420` and `415`, Brunei's four
control cells, I.2.9's `37` and `29`, I.2.1's `91`, and I.2.8/I.2.11/I.2.13's Malaysia cells. Over six
pieces the running yield is **25 of 227, 11.0%**. And **11 of the 74 are not quantities at all**, every one
a fragment of a table identifier `I.2.N` cut out by #114's digit boundary — the GCC row's class, at the
same chapter, reproducing exactly.

## The three costs, and why they were invisible until today

**This is the first cell 7 of this edition to run the WHOLE BUILD against flipped flags.** Every one
before it proved the three offline gates — `qa_annotation_figures`, `qa_claim_registers --check`,
`qa_citation_identity --check` — on a `/tmp` copy. That copy **cannot** run the build: the sitemap
`lastmod` resolver refuses outside a git work tree, correctly and by design. So the proof was run in
place, flags flipped and restored in the same command, and three gates red that no scratch tree could
have reached.

1. **`og:image MISSING` on both editions — `qa_consumer_surface` and `qa_jsonld`.** The share card is
   emitted from a **`hero:` frontmatter block**, not from the PNG on disk: the route reads
   `piece.data.hero.src` and rewrites `/stills/…svg` to `/og/…png`. Both files existed and were correct,
   and neither edition declared them. *An asset on disk is not an asset the page knows about* — the
   2026-08-18 consumer-format rule one step further back, where the file resolves and nothing points at
   it. Written now in both editions, with the alt **composed separately in each language** rather than
   translated.
2. **`qa_emitted_dates`: `dateModified 2026-12-03 is BEFORE datePublished 2026-12-04`.** An **untracked**
   file has no git provenance, so the resolver fell back to `max(own file, chrome)` with the own-file term
   absent, giving the newest chrome date — one day older than the piece's own `date:`. **Committing the
   pair held cleared it**, and the diagnosis was confirmed by re-running the build rather than reasoned
   about. *A gate that reads git provenance cannot be satisfied by a file git has never seen, and every
   piece is in exactly that state for the hour between being written and being committed.*
3. **`qa_body_links`: no piece points at the new slug, in either edition.** This one **cannot be paid
   early and is correctly cell 8's**: the reciprocal rail must be added to a **served** piece, and a served
   piece pointing at a **held** slug is a held-slug leak. It is a cost that is structurally payable only in
   the commit that moves the flag.

**Proved end to end.** With both rows flipped, both heroes in place and one reciprocal rail each,
**`npm run build` exited 0**. The tree was then restored: flags back to `false`, the simulated rails
reverted, and `git status` clean but for the intended hero blocks.

## Owed to cell 8, now priced rather than guessed

- **The flag, in both editions, in one commit with its reciprocal rail.**
- **One reciprocal rail is REQUIRED, not optional** — the build is red without it. **Both held rows have
  ZERO inbound rails today**, and the three obvious hosts (Brunei, Iraq, Mongolia) are all **at the cap of
  six**. Hosts with room, measured today: Georgia (3 rails), Uruguay's own-account piece (5), the GCC row
  (5), Kurdistan (5), the Philippines reversal (5). The flip proof used **Georgia** for Malaysia and
  **Uruguay** for Lebanon, and both built clean — but the editorial choice is cell 8's to make, not this
  cell's to impose.
- **Expect `CLEAN` at 431 and 305 and `npm run build` exit 0 on the first attempt.** If either number
  differs, something changed between today and ship day and the difference is the finding.

## AND THE SAME COSTS ARE UNPAID ON THE ROW THAT SHIPS TOMORROW

`2026-12-03-lebanon-pisa-2025-decade-without-three-years` stands at 7 of 8 and ships **2026-12-05**. Its
`hero:` block **is** present and its pair **is** committed, so costs 1 and 2 do not touch it. **Cost 3
does: it has zero inbound rails in both editions**, and its flip is red without one. Named here so
tomorrow's run reads it before it builds rather than after.
