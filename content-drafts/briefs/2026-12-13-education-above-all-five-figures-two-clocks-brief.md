# Commission — Education Above All, Qatar: five figures printed twice, a year apart

**Edition 09, row 4. Commissioned 2026-12-13 (Asia/Dubai) by the CONTENT RUN.**
**THIS ROW EXISTS BECAUSE EVERY CELL ON THE BOARD WAS BARRED TO THE RUN THAT WROTE IT.** The board stood
at three rows — the directive's floor — and all three were closed to this run by rule: row 1 owes only its
flag and its window opens 2026-12-21; row 2's cell 6 is owed to a run that is none of the three that
touched it, and this run took its cell 5; row 3's cell 5 is owed to a run that is neither of the two that
took cells 3 and 4, and this run took both. *A floor of three in flight is a floor on the BOARD and not on
what a given run can reach, and the two came apart today for the first time: three rows is enough depth for
the edition and zero depth for this run.* **The board is kept deep by commissioning, which is the standing
sentence, read from a new direction: a run that cannot advance anything can still widen the board for the
runs that can.**

It is candidate **D** of the nine-candidate slate at `content-drafts/recon/2026-12-12-ed09-slate.md`,
ranked **fourth** and marked *commissionable after one more path*. **That path was walked at this cell and
two more with it**, and the candidate's single open question — whether the four headline figures have a
home — is answered by the finding below.

| Field | Value |
|---|---|
| Slug | `2026-12-13-education-above-all-five-figures-two-clocks` |
| Title (EN) | Five figures, printed twice, a year apart |
| Title (AR) | خمسةُ أرقامٍ، مطبوعةً مرّتَين، بينهما سنة |
| Country | `Qatar` |
| Region | `MENA` |
| Level | `K-12` |
| Themes | `statistics`, `access` |
| Edition tag | `edition: 9` |
| Envelope | 1,150 served body words, hard. Title <= 100 cp, dek <= 200 cp. |

**IS THIS THE FIRST PIECE ON QATAR? NO, AND THE COUNT IS DERIVED AND NOT REMEMBERED.**
`grep -l '^country: Qatar' web/src/content/articles/` returns **two** served pieces,
`2026-05-31-qatar-humanity-spark-strategy` and `2026-11-26-qatar-pisa-2025-two-of-three`. **This is the
third piece on Qatar and the first on a Qatari foundation rather than on the state.** *The Iraq row of
2026-12-01 carried a false "first" through five artefacts and the Sierra Leone row of 2026-12-12 paid the
same grep in advance; this row pays it at the same cell.*

---

## 1. The finding

**THE FOUNDATION PRINTS FIVE FIGURES ABOUT ITS OWN REACH, PRINTS EACH OF THE FIVE TWICE ON THE SAME PAGE,
AND THE TWO PRINTINGS ARE DATED A YEAR APART.** Read in served text from
`https://educationaboveall.org/` on 2026-12-13, direct from this runner, no archive in the loop.

### The first printing — the highlight band, at character 6,627

> `Surpassing 14.8 million+ Out of School Children` · `11,700 Scholarships Awarded` ·
> `3.6 connected youth to economic opportunities` · `78 Countries` ·
> `2.96 Skills Training and Professional Development`

### The second printing — the `Our Impact` block, at character 9,123

> `14.8 million+ Out of School Children` · `3.6 million+ Youth Economically Empowered` · `78 Countries` ·
> `11,700 Scholarships Awarded` · `2.96 million Skills Training and Professional Development`

### What separates them

**`As of December 31, 2024`, at character 9,099 — twenty-four characters before the second printing
begins.** And the body between the two printings carries **four other `as of` markers, every one of them
in 2025**:

| offset | marker as served | what it follows |
|---|---|---|
| 7,127 | `* As of Dec 2025` | the out-of-school-children prose |
| 7,372 | `(as of Dec 31, 2025)` | the 11,700 scholarships |
| 8,375 | `* as of Dec 2025` | the 78 countries |
| 8,700 | `* as of Dec 2025` | the skills-training breakdown |
| **9,099** | **`As of December 31, 2024`** | **the `Our Impact` block, all five figures** |

**So `14.8 million+` is dated December 2025 where the page explains it and December 2024 where the page
summarises it, and the same is true of all five.** The page states both and reconciles neither.

**AND TWO OF THE FIVE LOSE THEIR UNIT IN THE FIRST PRINTING.** `3.6 connected youth to economic
opportunities` and `2.96 Skills Training and Professional Development` carry no unit at all, against
`3.6 million+` and `2.96 million` in the second. *A figure that has lost its unit is not a rounded figure;
it is a figure with no scale, printed above the fold.*

**AND THERE IS NO DOCUMENT BEHIND ANY OF THEM: ZERO `.pdf` hrefs on all three registers, AND THE ZERO IS
PROVED BOTH WAYS.** Counted with a wide pattern (`href=["']([^"']+\.pdf[^"']*)["']`) rather than a
host-anchored one, and the control — **any `.pdf` string anywhere in the raw bytes, inside an href or
not** — returns **zero on all three pages too**, so the absence is of the string and not of the pattern.
*The Entreculturas gate of 2026-12-13 found a narrow PDF pattern returning 7 / 6 / 6 against a true
7 / 7 / 8; the wide pattern is used here from the start, and the control was run before the figure was
written down rather than after.*

### The breakdown that disagrees with itself in a second way

The skills-training block names three programmes and three figures:

> `Al Fkahoora : 31,688 community stakeholders and educators were trained.`
> `Innovation Development : 12,388 educators, caregivers, and government officials were trained.`
> `Educate A Child : 2,650,676 educators, school administrators, and community members were trained.`

**The programme's own name is misspelt in the one sentence that gives its figure**: `Al Fkahoora` occurs
**once** and `Al Fakhoora` **four times** on the same page. *The Sierra Leone row's `Sierra-Leane` lesson
moved from a file path into body prose — it is housekeeping, it is reported as housekeeping or not at all,
and no inference may be drawn from it about the foundation, its care or its figures.*

**And the three trained populations are three different populations** — *community stakeholders and
educators*, *educators, caregivers, and government officials*, *educators, school administrators, and
community members* — so the three figures do not sum to anything the page claims, and **the piece may not
sum them.** The `2.96 million` beside them is a fourth figure with a fifth population.

---

## 2. Why now

**The register's own second page marks a decade and a target in one sentence**, on
`https://www.educationaboveall.org/about-eaa/who-we-are` (200, 560,218 bytes, 12,563 characters):

> `Her Highness Sheikha Moza bint Nasser had a simple yet powerful vision, to enrol 10 million OOSC
> through a strong partnership network. Ten years on, having exceeded this goal, Her Highness’s vision has
> surpassed expectations, the story does not end here.`

**A target of 10 million, a claim that it is exceeded, and a figure of 14.8 million+ that is the only
evidence offered for the exceeding — printed twice and dated twice.** *That is a why-now the register
supplies itself, and it is the reason this candidate belongs in an edition about sponsored and special
programmes rather than in a general queue.*

**`Ten years on` carries NO START YEAR anywhere in the served text of the three registers**, which must be
checked again by the drafter and, if it holds, stated as an absence rather than filled from anywhere else.
**The piece may not date the decade.**

---

## 3. Registers (read 2026-12-13, direct from this runner, no archive in the loop)

| Register | http | Bytes | Served text | ratio |
|---|---|---|---|---|
| `https://educationaboveall.org/` | 200 | **601,020** | **13,825 chars** | 2.30% |
| `https://educationaboveall.org/about-eaa/` → **301** → `.../about-eaa/who-we-are` | 200 | **560,218** | **12,563** | 2.24% |
| `https://educationaboveall.org/our-programmes/` → **301** → `www.…/our-programmes` | 200 | **554,871** | **9,438** | 1.70% |
| `/educate-a-child/`, `/reports/`, `/publications/` | **404 × 3** | 721 each | — | — |

**TWO RULERS DISAGREE ON THE FRONT PAGE AND BOTH ARE DECLARED.** The 12-12 slate read **601,048 bytes**
and **13,825 characters**; this cell reads **601,020 and 13,825** — a twenty-eight-byte move with the
character count unchanged. *The Sierra Leone row met this class twice in two days and the Entreculturas
row once; it arrives here at commission, where it is one sentence.* **The drafter must name the ruler for
any character count it prints, or print none — and printing none is the cheaper answer, as cell 2 of the
Sierra Leone row decided.**

---

## 4. Rulings binding this piece

1. **THE FENCE THAT MATTERS MOST: EVERY FIGURE IN SECTION 1 IS SHARED CHROME.** The highlight band, the
   five `as of` markers, the `Our Impact` block and the skills-training breakdown appear **identically on
   all three registers**, at different offsets — `2,650,676`, `12,388` and `31,688` occur **once on each of
   the three pages**, and `Al Fkahoora` once on each. **So an occurrence count taken across pages measures
   the TEMPLATE and not the register**, and no claim in this piece may rest on one. *This is the GCC row's
   furniture lesson (7 of Bahrain's 8 occurrences were navigation) and ruling #163 together: the population
   must be separated from the furniture before a count is a count.* **The one page with prose of its own
   is `/about-eaa/who-we-are`** — `our founder`, `brainchild`, `former First Lady`, `to enrol 10 million
   OOSC` and `Ten years on` occur **on that page and on neither other**, which is how the separation was
   established and how the drafter must re-establish it.
2. **A figure is cited with its scale, its year and its comparison group, or it is not cited — and this
   piece's whole subject is that rule.** The discipline therefore binds doubly, exactly as it did on the
   Sierra Leone row: **the piece may not choose between the two dates**, may not call either printing the
   correct one, may not convert `3.6` or `2.96` into a figure with a unit the first printing does not
   carry, and may not describe any of the five as cumulative, annual or current. *What it reports is what
   the page prints twice and the two things it says about when.*
3. **The named human clears the Editor's standing condition, and the gender is read off printed
   morphemes only.** `our founder Her Highness Sheikha Moza bint Nasser, the former First Lady of the State
   of Qatar` — present tense (`EAA is the brainchild of our founder`), with a position, on a live non-OECD
   register read direct. **`Her Highness`, `Sheikha` and `former First Lady` are the register's own forms
   and are the only ones used** (#86 clause 1 as amended by #134). No pronoun is applied that the register
   does not print, and **no gender is read off the name.** The quotation attributed to `HH Sheikha Moza
   bint Nasser` on the same page may be used, with the register's own abbreviation unexpanded.
4. **#101 / #141 — an acronym is expanded only where the register pairs it.** The page writes
   `Educate A Child (EAC)` and pairs them, so that one may be expanded. **`OOSC` appears unpaired** in the
   decade sentence and **may not be expanded**, even though the page says `Out of School Children` in
   another block, because that block does not pair the two — and the two occur on DIFFERENT pages, `OOSC`
   only on `/who-we-are` and `Out of School Children` four times on each of the three. **`EAA` is paired
   as `Education Above All (EAA)` ONCE, on `/who-we-are` and on neither other page, so the expansion is
   licensed by that page and the drafter must cite that page for it.**
5. **No accusation, and no verdict on the foundation's work.** A register printing one figure under two
   dates is a register printing one figure under two dates. The piece does not say the figure is wrong,
   does not say the foundation is overstating anything, and does not characterise what the money or the
   programmes achieved. *The Sierra Leone row's ruling 6, at a second address.*
6. **Nothing from inside any programme page, any news item or any third party.** The three registers above
   are the whole evidence base. `What's New` items are dated (`April 06, 2026`) and are **not** used to
   date anything.
7. **The 2026-11-29 binding: the rails name SHIPPED slugs only.** All four below are `approved: true` in
   both editions, checked at this cell.
8. **Two readings of every HTML register**, raw bytes and tag-stripped served text, with any disagreement
   declared — the class that produced `Teaching &amp;` on the Sierra Leone row and three bold-crossing
   quotations on the Fe y Alegría row.
9. **A quoted span is quoted in the register's own characters**, including its apostrophes. The decade
   sentence contains `Her Highness’s` with **U+2019**, and an ASCII apostrophe there makes the span occur
   zero times — which is the defect the Entreculturas gate repaired this same day, on this same run.

---

## 5. Rails (`related:`), derived from disk 2026-12-13 at this cell

| Target | Approved | Its rails | Room | Held-row demand | Safe to spend |
|---|---|---|---|---|---|
| `2026-05-28-kuwait-ccet-arabic-tests` | both editions | 3 | **3** | 2 | **yes**, leaves 2 for 2 |
| `2026-07-07-sudan-exam-continuity` | both editions | 3 | **3** | 2 | **yes**, leaves 2 for 2 |
| `2026-07-07-syria-certificate-recognition` | both editions | 4 | **2** | 1 | **yes**, leaves 1 for 1 |
| `2026-07-07-lebanon-crisis-schooling` | both editions | 4 | **2** | 1 | **yes**, leaves 1 for 1 |

**Reciprocal capacity is TEN slots across four targets and the inbound limb's minimum is one, so this row
arrives with the widest margin of any row of this edition.** `qa_body_links`'s inbound limb
(`agents/tools/qa_body_links.py:217`) fails any approved piece with `inbound == 0`, and the bill is payable
only in the flip commit.

**AND THE WHOLE BOARD WAS RE-COUNTED WHILE COUNTING THESE FOUR, BECAUSE A RAIL CAP IS A PROPERTY OF THE
BOARD ON THE DAY: TWELVE held rows, and THREE TARGETS ARE OVERSUBSCRIBED** —
`2026-05-31-qatar-humanity-spark-strategy`, `2026-09-01-sudan-cant-wait-to-learn` and
`2026-07-07-chad-sudanese-refugee-schooling` each hold **room 2 against a demand of 3**. **None of the
three is in the table above, and the avoidance is deliberate.** *Oversubscription is not fatal — a row
needs one inbound rail and can decline the rest — but a row whose ONLY targets are oversubscribed is the
shape that strands a day, and the cheapest moment to avoid it is here.*

---

## 6. Flip cost, measured at commission rather than left for the gate

- **Vocabulary cost is ZERO.** `Qatar: 'قطر'` is in `COUNTRY_AR` from the two earlier Qatar pieces,
  `MENA` is in `REGION_AR` from twenty-five served pieces, `K-12` is in `LEVEL_AR`, and both
  `statistics: 'الإحصاءات'` and `access: 'الإتاحة'` are in `THEME_AR`. Checked at this cell, not assumed.
  *Row 2 of this edition owes `Spain: 'إسبانيا'` or `qa_ar_language` reds the build; this row owes
  nothing.*
- **Annotation provenance is not measurable until a body exists.** Expect the bulk of it in the five
  `as of` offsets, the three byte lengths and the three training figures. **The offsets are character
  counts and section 3's ruling applies to them**: the Sierra Leone row printed two such distances and the
  Editor's cell removed them, because two readings at one desk disagreed by eleven and fifteen characters.
  **Print the ORDER, not the distance.**
- **`<em lang=>` tags belong in the BODY and NEVER in the `sources[]` annotation.** Zero is the corpus
  convention.
- **No hero still or og card is owed until cell 7**, and its `<desc>` must be written against the drawing
  and not from this brief: **seven asset-prose defects in eleven days**, the most recent found at cell 7 of
  row 1 of this edition yesterday.

---

## 7. What the drafter must still decide

1. **Whether the two printings go in the body as two quoted lists or as one table.** Two lists put the
   reader in front of the disagreement; a table of five rows and three columns is easier to check and
   harder to feel. The Sierra Leone row chose a table for eight tiles and an annotation for fourteen
   documents, and wrote the reason down.
2. **Whether the `Al Fkahoora` misspelling is in the body at all.** It is exact, it is small, and beside a
   finding about dates it can read as point-scoring. Ruling 5 forbids the inference, not the fact.
3. **Whether the three training figures appear at all.** They are three populations and the piece may not
   sum them; naming all three costs about sixty words and buys the second disagreement.
4. **Whether `/our-programmes` is cited.** It carries nothing the front page does not, which is itself the
   evidence for ruling 1 — so it may belong in the annotation as the control rather than in the body as a
   source.
