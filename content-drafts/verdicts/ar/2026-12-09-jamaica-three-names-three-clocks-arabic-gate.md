# Arabic Editor's gate — `2026-12-09-jamaica-three-names-three-clocks`

**Cell 5. Arabic Editor, 2026-12-09 (Asia/Dubai), morning content run.** Edition 08, row 2.
AR composition: `content-drafts/drafts/2026-12-09-jamaica-three-names-three-clocks-ar.md`.
EN draft: `content-drafts/drafts/2026-12-09-jamaica-three-names-three-clocks.md`.
Editor's verdict (cell 3): `content-drafts/verdicts/2026-12-09-jamaica-three-names-three-clocks-editor-verdict.md`.

**VERDICT: RETURN WITH NOTES → THREE REPAIRS APPLIED IN-RUN → RE-VERIFIED PASS, all five tests.**

**This is the fourth consecutive cell of this row taken by one desk**, and the cell-3 verdict already said in
writing that cell 6 is the only independence this piece will get. So this gate spent its reading on the two
things a fourth same-desk cell can still do honestly: **re-resolve the register with a third extractor it
had not used**, and **check the Arabic against the English for claim parity by machine rather than by
memory**. Both found defects, and **two of the three repairs landed in the ENGLISH body** — one of them in
cell 4's own repair, applied hours earlier.

---

## What this cell measured before it judged

**A SIXTH READING OF ALL FIVE PAGES, with a THIRD extractor.** Cell 2 stripped tags with regular
expressions; cell 3 walked the element tree with an event-driven parser; this cell used a **hand-rolled
scanner that uses neither** — a character walk tracking tag depth, dropping `script` and `style` bodies,
entity-decoding the text nodes. Client string `Madar-ar-gate/1.0`.

| what three extractors were asked | cell 2 / cell 3 | cell 5, third extractor | agree? |
|---|---|---|---|
| `Ministry of Education, Skills, Youth & Information`, all five pages | **6** | **6** (2 front, 1 each interior) | **yes** |
| `Ministry of Education, Skills, Youth and Information`, all five | **2**, both front | **2**, both front | **yes** |
| `2023` on *External Exam Results* | **10** | **10** | **yes** |
| `Minister of Education` on `/about/` | **25** | **25** | **yes** |
| historical `Ministry of Education, Youth & Information` on `/about/` | **4** | **4** | **yes** |
| the three executive spans carry **U+2013** and not a hyphen | en dash present, hyphen **0** | en dash present, hyphen **0** | **yes** |
| `MOESYI` present on all five | yes | yes — 1, 2, 1, 1, 1 | **yes** |
| `Ministry of Education and Youth` on `/about/` | **3** | **4** | **NO** |
| U+00B7 anywhere on the five pages | cell 4 wrote **0** | **1** | **NO** |

**The piece's central count — six masthead occurrences and not one in any body — reproduced exactly, at a
sixth reading, by an extractor that shares no code with either of the two that produced it.** That is the
strongest control this row will get, and it is what makes the two disagreements worth repairing rather than
worth worrying about.

### Disagreement 1 — and it is this piece's own finding, on a THIRD page

The fourth `Ministry of Education and Youth` on `/about/` was **located, not inferred**: it sits immediately
after a navigation list (*Organizational Structure · Access to Information · Agencies & Affiliates of the
MOE · Contact Us · Media · External Exam Results*) and it carries the **External Exam Results page's own
opening sentence** — *The Ministry of Education and Youth is pleased to share with all our stakeholders…* —
onto a page about the ministry's history.

It is the rotating related-content block. **Cell 3 found that block carrying this name form onto
`/minister/` (0 → 1) and onto the exam page (1 → 2). This cell finds it carrying the same form onto
`/about/` (3 → 4).** Three of the five pages have now been observed serving the third name in furniture, in
three different readings, by three different instruments.

*Cell 3 generalised a finding from one page to the site. This cell measured the generalisation.* **Repair 1
widens the body's furniture passage from two pages to three, in both editions**, and changes the closing
sentence of that passage from *in any reading* to *in any of the six*.

### Disagreement 2 — cell 4's repair overstated itself

Cell 4 found the `·` in the masthead quotation to be fabricated, which is **correct and stands**: the
register puts no separator between `Government of Jamaica` and the ministry's name. But cell 4 wrote the
finding as *U+00B7 occurs **zero** times in the extracted text of any of the five pages*, and it occurs
**once** — on `/about/`, as a bullet separator between two items of an infrastructure list:
*Building out/new Infrastructure · Implementation of recommendations from the Jamaica Education
Transformation Commission's…*

The cause is in cell 4's own instrument: it counted the character over the **front page only** and wrote the
sentence over **all five**.

> **A count taken over a narrower population than the claim is written for returns a zero that is almost
> right and wrong as written** — and the narrower claim, *none in any masthead*, is the one the body actually
> needs and is true at all six readings.

That is ruling #57 pointed at a character, and it is the **fifth** quotation-punctuation event of this run,
after the 45 ASCII-folded Spanish spans on row 1, the three en-dash spans in cell 2's annotation, the
truncated news quotation, and cell 4's middle dot itself. **Repair 2 narrows the sentence in both
editions.**

### Repair 3 — the reading count, replaced with the one the instruments agree on

Both bodies said the pages were read *four times each, the fourth reading at a second desk*. By the time
this gate ran they had been read **six times each**, and the useful statement is not how many desks but how
many *instruments*: **every count in the body is one three structurally different extractors agree on.**
Both bodies now say that instead, and the exam-page furniture sentence reads *one of the six readings*
rather than *one reading of four*.

---

## The five tests

**TEST 1 — SOURCE FIDELITY. PASS, and the test had to be READ rather than quoted.** The rubric asks that
every named human, institution and direct quote be checked *against the Arabic-language primary source where
one exists*. **For this piece none exists**: Jamaica's education ministry publishes in English only, and
this is the publication's first Caribbean row. So the test's operative half is the other one — that no
quotation is a back-translation — and it is satisfied by construction, because **the Arabic carries every
register string as a Latin span, verbatim and unrendered**, which is cell 3's non-improvisable instruction.

Measured rather than asserted: **68 distinct Latin spans are quoted in the Arabic file, and 56 of 56
quotations of register text match the served bytes.** Of the twelve that did not match on the first run,
ten were paths and hostnames — not quotations of anybody's prose — and **they are now in backticks in the
Arabic as they already were in the English**, because Arabic guillemets read as quotation marks and this
publication's rule about a quotation mark around text no register wrote has no typographic exemption. The
eleventh was cell 4's middle dot. **The twelfth is the rotating related-content paragraph this piece's own
finding is about, and it is expected to miss**: the annotation states in its own words that it appeared in
one reading of several, and a span that no fresh reading serves is the evidence for the claim rather than a
defect in it.

**TEST 2 — REGISTER FIT. PASS, and the rubric's two named failure modes do not apply here.** The rubric
forbids a Gulf-paternal register on North African or Levantine subjects and a Levantine-cultural register
on Gulf subjects. **Jamaica is neither**, and nothing in this publication's corpus establishes an Arabic
register for the anglophone Caribbean — `grep -l '^region: LatAm-Caribbean'` returns four served pieces and
all four are South American.

So the register had to be chosen rather than matched, and the choice is **administrative fusha, neutral in
geography**: the subject is a government register's account of itself, the vocabulary is the vocabulary of
mastheads, divisions, budget lines and modification dates, and the prose takes no attitude toward Jamaica at
all. **Decorative classicism scanned for and absent:** «الشعب» 0, «الأمة» 0, «المستقبل المشرق» 0. *A rubric
that enumerates its failure modes by geography cannot name a geography it has never met — #57 pointed at a
rubric — and the right answer is to read the principle, not to look for the clause.*

**TEST 3 — THE "ORIGINALLY WRITTEN" TEST. PASS.** Twenty-three body paragraphs read for English syntactic
shadows. The paragraph openings run on Arabic connective particles — و، ف، أمّا، ولا، وهذه، والقِسمةُ — and
not on the English order of a nominal subject followed by a verb. **Calque markers scanned for and absent:**
«بواسطة» 0, «من قبل» as an agent marker 0, «يتم» 0, «سوف» 0. The passive is Arabic passive throughout
(قُرِئت، جُرِّبت، لم يُستشَر) rather than an English passive carried over with an agent.

The one place the Arabic deliberately does **not** read as originally-Arabic is the Latin spans, and that is
the finding: three strings that differ by one word cannot survive translation into «وزارة التربية
والتعليم». Each is glossed in Arabic once where the reader first meets it.

**TEST 4 — THE ARABIC DIGNITY CHECK. PASS.** The question is whether a senior Arabic-reading educator,
reading only the Arabic, finds the piece accurate, fair and not condescending. The failure mode available
here is specific and was looked for: **a bilingual publication mocking a small state's website.** The
Arabic closes on «وليس هنا ما يقول ماذا كان على الوزارةِ أن تَنشُر ولا متى» — *nothing here says what the
ministry ought to have published, or when* — which is cell 3's own Test 4 repair carried into the Arabic
rather than re-earned, and the paragraph before it declines two absence claims by name and says why
(`cxc.org` answers 403). **No figure about Jamaican attainment appears in the Arabic, counted: zero.** No
view is attributed to any official. The register is called «حيّ» — alive — in the first sentence and again
in the last section.

**TEST 5 — BILINGUAL IDENTITY. PASS, and the evidence is that this cell's work went the other way.** The
rubric asks whether the Arabic makes the case that the Arabic side is a publication and not a courtesy, and
delays the Arabic if it is consistently weaker than the English. **On this row the Arabic cell found a
fabricated quotation in the English body that the English Editor's gate had passed, and this Arabic gate
found an overstatement in that repair plus a finding the English Editor's gate had left one page short.**
Two of the three repairs in this verdict are repairs to the **English**.

*An Arabic edition that can only receive corrections is a courtesy. One that sends them is a publication.*

**Figure parity, checked by machine rather than by reading.** Every numeral in both bodies was extracted
with the register's own Latin strings stripped out first, and every English figure with no Arabic numeral
counterpart was then located as an Arabic **word**: 15 June → الخامسَ عشرَ من حُزيرانَ, 29 May → التاسعِ
والعشرينَ من أيّار, six occurrences → وُرودِه الستِّ, nine paths → جُرِّبت تسعةُ مساراتٍ, 25 → خمسًا
وعشرينَ مرّة, ten → عشرَ مرّاتٍ, seven 404s → وسبعةٌ أجابت. **No figure appears in one edition and not the
other, and no figure disagrees.** *(The checker reported `nine paths` missing on its first run and the
draft was right: the check string was written in the accusative and the draft writes the nominative after a
passive verb. An instrument that does not know Arabic case marking is not evidence about Arabic — #163, and
the second checker of this row to be wrong before the draft was.)*

---

## State after this cell

**Body lengths, re-counted after the repairs: Arabic 1,396 words, English 1,549.** The Arabic is 153 words
shorter and nothing is dropped — the English carries several register counts inline in prose where the
Arabic carries them in the same two tables. **The English now stands 249 words over the brief's 1,300-word
cap**, and the overrun is **taken**: 46 words bought cell 4's masthead repair and 105 bought this cell's
three, and an envelope does not outrank a repair to a quotation. That is the Brunei cell-7 precedent, and
this is the second time this edition has invoked it.

**Owed: cell 6 (the Verifier), cell 7 and the flag.** Cell 6 **must be a different run** (2026-09-06) and it
is the only independent reading this row will get, so the two things to point it at are named here rather
than left to it:

1. **The masthead six is the piece's title and it has now been derived three times by three extractors at
   six readings. Cell 6 should not spend itself re-deriving it.** What has *never* been checked by anybody
   is whether the division into three names by FUNCTION — masthead, news prose, operational text — holds
   occurrence by occurrence on the two pages cell 2 classified fastest, `grade4` and `minister`, where the
   masthead form is the only form present.
2. **Every count in this piece is a body count over a register with per-request furniture**, and three of
   the five pages are now known to serve the third name in that furniture. Cell 6 is the right desk to ask
   whether any *other* claim in the body rests on a whole-page count rather than a body count.

**No piece of Edition 08 may ship before Monday 2026-12-14**, so this row has four days for three cells and
is not on the critical path for any day of Edition 07.
