# Editor's five-test verdict — `2026-12-12-sierra-leone-eight-counters-no-year`

**Cell 3. 2026-12-13 (Asia/Dubai), content run. Verdict: RETURN WITH ITEMS — SIX CORRECTIONS APPLIED
IN-RUN, one additive clause, one measurement recorded → PASS.**

**THE HEADLINE IS THAT THIS PIECE'S OWN METHOD SECTION WAS RIGHT AND ITS OWN INSTRUMENT WAS BLIND IN
EXACTLY THE WAY THAT SECTION WARNS ABOUT, ON THE SAME DOCUMENT, IN THE SAME CELL.** The body says that
searching the sector plan for a phrase fails because the text lives in kerned `TJ` arrays. The same cell
then counted that plan's cover page by its plain `Tj` operations and reported **two pieces of text where
there are five** — missing, among them, **the plan's own title, which the cover does carry as text, at
38.8986 point.** *A fence written against one instrument does not transfer to the next instrument the same
cell reaches for.*

Everything else about the finding survives independent re-measurement, and most of it to the digit.

---

## Test 1 — Sourcing reality. **FAIL AS RECEIVED, REPAIRED, THEN PASS. Four defects.**

Both registers were re-fetched at this cell, direct from this runner, no archive in the loop: the front
page at `https://mbsse.gov.sl/` and the 6,094,884-byte sector plan.

### ITEM 1 — A QUOTATION MARK AROUND A CHARACTER THE REGISTER DID NOT WRITE. Body and annotation.

The welcome block is quoted in both channels as `…delivering the Government's Free Quality School
Education…` with an **ASCII apostrophe**. The register writes `Government’s` with **U+2019**. As printed,
the span occurs **zero** times in the served text; with the register's own character it occurs **once**.
Repaired in both, and the register's closing full stop restored with it.

*This is the Uruguay defect of 2026-11-30 (diacritics folded out of Spanish quotations in an annotation)
and the Fe y Alegría defect of 2026-12-12 (a quotation true only in a tag-stripped reading) at a third
address, and it is the first of the family to turn on a single punctuation mark.* **The class is now
three registers old and it has never once been caught by a gate**, because no instrument this operation
owns compares a quoted span in a held draft against the bytes it claims.

### ITEM 2 — THE COVER PAGE HOLDS FIVE SHOW-TEXT OPERATIONS, NOT TWO. Body and annotation.

The 621-byte stream is reproduced exactly as the draft says it is. What is in it:

| operation | point size | text |
|---|---|---|
| `[(Sierr)14 (a Leone Education )]TJ` | 38.8986 | the title, line 1 |
| `[(Sector Pla)-14 (n)]TJ` | 38.8986 | the title, line 2 |
| `[(T)99.8 (r)-24.8 (ansf)9.6 (or)…(All)]TJ` | 24.6567 | the strapline |
| `(Government of Sierra Leone)Tj` | 10 | the government's name |
| `(2022 - 2026)Tj` | **74.7043** | the period |

**Two plain `Tj` and three kerned `TJ`.** The draft's "exactly TWO" is the count of the former. So the
body's *holds exactly two pieces of text* was wrong, and its *Seven and a half times the size* compared
the period against the smallest of the other four rather than against the title — the period is
**1.92×** the title's point size and **7.47×** the government's name.

**The superlative survives and is now better evidenced: `2022 - 2026` at 74.7043 point is the largest
text on that cover, and `2022 - 2026` occurs exactly once in all 10,661,292 inflated bytes.** Both
re-measured here.

**AND THE REPAIR MAKES THE METHOD SECTION STRONGER RATHER THAN WEAKER.** The body said *this desk was
about to report that the plan's cover carries no title as text*. It now prints the stored form —
`(Sierr)14 (a Leone Education )` and `(Sector Pla)-14 (n)` — so the reader sees why
`Education Sector Plan` returns **zero** occurrences, which it does, re-measured. And the body now carries
the second instance too: *its own first count of that cover returned two pieces of text where there are
five, because it counted the plain operations and not the kerned arrays.* *#163 for the eighth time, and
the first time this operation has recorded the same blindness twice on one file.*

### ITEM 3 — TWO CHARACTER DISTANCES PRESENTED AS THE PAGE'S OWN. Body and annotation.

The body said the page settles the minister question **613 characters later** and dates the former
minister **1,867 characters later**, both "measured in the served text". Re-measured at this cell with the
same method on the same page on the same day:

| string | cell 2's offset | this cell's offset |
|---|---|---|
| `Honorable Minister, Dr David Sengeh` | 2,214 | **2,220** |
| the welcome block | 2,827 | **2,844** |
| the predecessor sentence | 4,081 | **4,102** |
| → the two distances | 613 and 1,867 | **624 and 1,882** |

**The brief's own section-3 ruling requires the ruler to be declared for any character count, and cell 2's
own decision 3 was to print no character count in the body at all. A distance measured in characters of
served text is a character count.** The body now states the **order** of the three strings — which both
readings agree on, and which is the whole of what the sentence needs — and gives no distance; the two
readings and their disagreement are in the annotation. *The fix is not a hedge: the order is the evidence
and the distance never was.*

### ITEM 4 — THE "EXACTLY ONCE" CLAIM NEEDS ITS BOUNDARY. Annotation.

The annotation claimed every one of the eight counters *occurs there exactly once, counted*. Counted as
plain substrings of the served text, **seven occur once and `3000000000` occurs twice** — because it is a
substring of `103000000000`, the subsidies figure two tiles above it. Counted **as whole tokens with a
digit boundary on both sides, all eight occur exactly once.** The claim is true under the right instrument
and the instrument is now named.

*On a piece whose entire argument is that a count means nothing without its population, an unbounded
substring count is the one error it cannot afford — and it is the same digit boundary `qa_annotation_figures`
uses under #114. The piece itself makes this exact point two sentences away, about `160` occurring
twenty-two times in the raw bytes and once in the served text, which is verified here.*

### WHAT TEST 1 CLEARED — every other figure in the piece, re-measured

- **The eight counters and their eight labels, verbatim from the served text, each exactly once as a
  token.** The table reproduces to the character, including `Teaching & Learning Materials Procured` in
  its served form (the entity form `&amp;` occurs once in the raw bytes and **zero** times in the served
  text; the ampersand form **zero** and **once** respectively — counted both ways, as the brief required).
- **The 295-character span is exactly 295 characters**, measured from the first figure to the end of the
  last label, with **zero** four-digit year tokens in it, **zero** `since` and **zero** `as of`. The three
  four-digit strings inside it are `3044`, `5000` and `4334`, which are figures and not years — the body
  says *year* and is correct.
- **`160` occurs 22 times in the raw bytes and once in the served text.** Reproduced.
- **All fourteen policy PDFs: http 200, `application/pdf`, every byte length and every `Last-Modified`
  header to the digit, and the month in each upload path equal to the month in its own header — FOURTEEN
  FOR FOURTEEN, no exception in either direction.** The fourteen are the page's own distinct `.pdf` hrefs,
  enumerated independently here at **14**.
- **The total is 25,428,743 bytes**, summed from this cell's own fourteen readings.
- **The sector plan**: `%PDF-1.7`, **171** inflatable streams, **10,661,292** inflated bytes, **23,156**
  `TJ` arrays against **4,555** plain `Tj`, the 621-byte cover stream, `2022 - 2026` once,
  `Education Sector Plan` zero. Every one reproduced.
- **The minister strings**: the ticker headline once, the predecessor sentence verbatim once, `Hon.` once,
  `Mr. Sackey` once, `January 26, 2024` once, `July 5, 2023` once.
- **The coverage count**: `grep -l '^country: Sierra Leone'` returns exactly the three pieces the brief
  names, so this is the **fourth** and the first in **106 days** — both derived here, not carried.
- **The rails**: all four targets `approved: true` in BOTH editions, with 4, 6, 6 and 3 outbound rails, so
  room **2, 0, 0, 3** — five slots across two targets, identical in EN and AR. Reproduced from disk.
- **1,250 days** from 11 July 2023 to the dateline of 12 December 2026. Correct.

---

## Test 2 — Specificity. **PASS, and it is the strongest of the five.**

A named country, a named ministry, a named host, eight figures quoted character for character, fourteen
documents with three properties each, one document opened to its cover stream, and a named human in the
present tense with his function in the register's own verb. **Nothing in this piece could be relocated by
find-and-replace**, because every sentence in it is about one page's own bytes.

The named human clears the Editor's standing condition **with no caveat**: `Hon. Conrad Sackey, heads the
Ministry and provides political leadership…`, present tense, on a live non-OECD register read direct —
and the register dates its own former minister in its own sentence, so the slate's fence is dissolved
rather than eased. **No gender is read off any name** (#86 clause 1 as amended by #134); the only gendered
forms used of either man are the register's own `Hon.`, `Mr.` and `his predecessor`.

---

## Test 3 — The "why now" test. **FAIL AS RECEIVED ON A CLOCK, REPAIRED, THEN PASS.**

### ITEM 5 — A RELATIVE-TIME CLAIM ON A PIECE THAT CANNOT SHIP FOR EIGHT DAYS. Body.

The body read *its period ends in **nineteen days***. Nineteen is exact on the dateline of 12 December
2026 and **wrong on every day of the window this piece ships in**: Edition 09 opens 2026-12-21, where the
answer is **ten**, and closes 2026-12-27, where it is **four**. Repaired to the date itself — *that period
ends on 31 December 2026* — with the section heading (*The plan that runs out this month*) and the
closing clause (*from 1 January…*) already correct and now consistent with it.

*A relative-time figure is a figure, and it is the only kind whose value is decided by the flip commit
rather than by the drafting. This row's flag may not move before 2026-12-21 by the edition's own window,
which is written in its own ledger line — so the staleness was not a risk, it was a certainty.*

**The why-now itself is unusually strong and is untouched by the repair**: the newest document on that
page that plans a period stops planning inside this edition's window, the three documents newer than it
plan nothing, and the eight undated counters are what a reader meets first.

---

## Test 4 — The dignity check. **PASS.**

The ministry is not accused of anything. The absence of a period is reported as an absence and the two
habits as two habits; the misspelt `Sierra-Leane` path is one sentence, labelled housekeeping, with an
explicit statement that nothing follows from it, and the brief's ruling 6 is honoured in letter and in
tone. *A senior Freetown educator reading this would find a precise description of their ministry's own
front page and no verdict on their ministry.*

**ONE ADDITION WAS MADE AT THIS CELL IN THE PIECE'S FAVOUR, AND IT IS THE ONLY NON-DEFECT EDIT HERE.**
`SCHOOL-HEALTH-POLICY-2021.pdf` carries **2021** in its name while both server channels put it in **August
2022** — the one file of the fourteen whose name disagrees with both channels, and the mirror of the
census case the body already features. The piece's claim is scoped to the two server channels and was
never wrong; **stating the exception is what makes the scope visible.** Thirty-one words.

---

## Test 5 — Fit with the long arc. **PASS, and this piece is a type specimen.**

Madār's standing rule is that a figure travels with its scale, its period and its comparison group. This
piece points that rule at somebody else's shop window and **refuses, in its own annotations, to do to its
own figures what it is describing** — no period is inferred for any of the eight, no Leones are converted,
and no tile is called annual or cumulative. *The restraint is the argument.*

---

## 6. The envelope — paid, and paid the hard way.

**The brief sets `1,150 served body words, hard`. The body arrived at 1,031 and leaves this cell at
1,148 — two words under the bar.**

The six repairs cost **170 words**, taking it to **1,201, fifty-one over**. Three cuts returned **53**: the
character-distance note moved into the annotation where the two-rulers discussion already lives, the
cover-stream paragraph restated as one list instead of two sentences, and the new school-health clause
tightened.

*This is the same bill the Entreculturas Arabic gate refused four hours earlier in this run, and it is
recorded as the contrast: that row's repairs cost 46 words against a body already 142 over, where no cut
short of deleting a finding could reach the bar; this row's cost 170 against a body 119 under, where three
structural cuts paid it in full. **A gate can pay an envelope when the body arrives inside it and cannot
when the body does not, and the difference is decided at cell 2, not at the gate.***

---

## 7. Measurements recorded, not repaired.

**A. A THIRD READING OF THE FRONT PAGE, AND THE DRAFTING CELL'S IS THE OUTLIER.** The 12-12 slate read
**308,742 bytes / 9,389 characters**; cell 2 read **308,758 / 9,377**; this cell re-fetched and read
**308,742 / 9,389** again. Two of three agree. The annotation had carried cell 2's figure as the primary
one and now names all three. *The brief called this two rulers disagreeing; with a third reading it is one
ruler and one anomaly, and the honest form is to print the population.*

**B. THE #114 BILL IS LARGE AND IT IS CELL 7's.** The annotation holds **100 distinct numeric tokens and
76 of them are in no body of either edition** — the expected consequence of cell 2's decision 1, which put
the fourteen-row table of byte lengths, upload paths and header dates in the annotation with its reason.
Measured here so cell 7 does not discover it: *a bill measured two cells early is paid by a run with
slack, and a bill discovered at the gate is paid by the day's publication.*

**C. VOCABULARY COST IS ZERO**, re-checked: `Sierra Leone` in `COUNTRY_AR`, `Africa` in `REGION_AR`,
`K-12` in `LEVEL_AR`, and `statistics`, `access` and `government-led programs` in `THEME_AR`.

---

## Verdict

**PASS, after six corrections applied in-run.** Title **62** of 100, dek **186** of 200, body **1,148** of
1,150, eight source entries, zero `<em>` tags in the frontmatter, YAML parsing in both. `approved: false`.

**Cell 4 — the Arabic composition — is free to any run.** **Cell 5 should not be taken by whichever run
takes cell 4**, by the judgment this operation applied to rows 1 and 2 of this edition: an Arabic gate on
an Arabic body the same run composed buys a cell and no independence. **Cell 6 is owed to a run that is
neither cell 2's nor this one's**, which is the 2026-09-06 binding.

**What cell 6 owes this piece beyond its own trace:** a third reading of the cover stream. The count went
from two to five at this cell on one desk's reading of one 621-byte stream, and a number that has already
moved once is the number a verifier should move last.

Cells: 1, 2, **3** done — **3 of 8**.
