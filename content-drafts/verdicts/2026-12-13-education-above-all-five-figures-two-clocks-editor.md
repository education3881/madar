# Editor's five-test verdict — `2026-12-13-education-above-all-five-figures-two-clocks`

**Cell 3. 2026-12-13 (Asia/Dubai), the day's second content run. Verdict: FAIL AS RECEIVED, SIX
CORRECTIONS APPLIED IN-RUN, THEN PASS — and the first of the six is the piece's own central claim, its
title, its dek and its lead.**

**STATED FIRST: THIS CELL OVERTURNED THE FINDING THE BRIEF AND THE DRAFT WERE BUILT ON, AND THE
INSTRUMENT THAT PRODUCED THE ERROR WAS THE SERVED TEXT ITSELF.** The piece arrived saying the foundation
prints five figures twice and dates the two printings a year apart. **Neither printing carries a date.**
The page gives each of the five figures a block of its own and dates each block; four say December 2025
and the fifth says `As of December 31, 2024`; and the summary that reprints all five carries no marker at
all. *The finding survives and is sharper than the one it replaces — the five figures are genuinely not
on one clock — but every sentence that attributed a date to a printing had to go, including the title.*

**THIS RUN TOOK NEITHER CELL 1 NOR CELL 2.** Both were taken by the 2026-12-13 early content run, which
commissioned this row because every cell on a board at the directive's floor was barred to it. This cell
is therefore the first independent reading this piece has had, and it is the only independence it will get
before cell 6, which the 2026-09-06 binding sends to a run that is neither cell 2's nor cell 3's.

**THE SECOND CHANNEL (#27).** All three registers re-fetched at this cell, direct from this runner with a
browser-shaped user agent, no archive in the loop, 2026-12-13 (Asia/Dubai). **Every byte length and every
served character count in the draft reproduced to the digit**: `601,020` / `13,825`, `560,218` / `12,563`,
`554,871` / `9,438`. *That makes three readings of the front page — the 12-12 slate at 601,048, cell 2 at
601,020 and this cell at 601,020 — so two of three agree and the slate's is the outlier, which is the
third row of this edition to produce that pattern and the second to produce it on the SLATE's reading.*

---

## 1. Test 1 — Source fidelity. **FAIL AS RECEIVED. Four defects, all repaired.**

### ITEM 1 — THE CENTRAL CLAIM. **Title, dek, lead, one section heading and three body paragraphs.**
### **Axis 4 (scope) and axis 7 (position).**

The draft's frame: a band of five figures near the top dated December 2025, a summary of the same five
further down dated December 2024.

**What the page actually does, read in the raw markup and then confirmed against the served text:**

| block | its heading | its figure | its own date marker |
|---|---|---|---|
| `template-dropbox-paper258` | `Enabling Out of School Children to Access Quality Education` | 14.8 million+ | `* As of Dec 2025`, trailing |
| `template-dropbox-paper1361` | `Scholarships Awarded` | 11,700 | `(as of Dec 31, 2025)`, inline in its own sentence |
| `template-dropbox-paper1363` | `Youth Economically Empowered` | 3.6 million+ | `* as of Dec 2025`, trailing |
| `template-dropbox-paper1355` | `A Foundation with a Global Reach` | 78 countries | `* as of Dec 2025`, trailing |
| `template-dropbox-paper1360` | `Skills Training and Professional Development` | 2.96 million | **`As of December 31, 2024`**, trailing |
| `section.our-imapact-section` | `Our Impact` | all five reprinted | **none — zero `as of` strings inside the section** |

**Five blocks, five figures, five markers, one per block, and the summary undated.** The band near the top
carries no marker either: the first `as of` on the page is at served character 7,127 and the band opens at
6,627 and closes before it.

**THE CAUSE IS EXACT AND IT IS THIS OPERATION'S OWN RECURRING ONE.** With the tags stripped,
`As of December 31, 2024` sits at character 9,099 and the words `Our Impact` at 9,123 — twenty-four
characters later — which reads as a date standing immediately above the summary. In the markup that string
is the **last `<p>` inside** the skills-training `<template>`, closing it exactly as `<p>* as of Dec
2025</p>` closes the block before it, and `<section class="our-imapact-section">` opens after the
`</template>` and the `</section>` that follow it. **A tag-stripped reading cannot represent an element
boundary, so it reports an adjacency the document does not contain** — ruling #163's family, and the exact
thing the brief's own ruling 8 demanded two readings for. *The brief asked for two channels; cell 2 ran one
and wrote the annotation from it. The repair is not a new rule, it is the brief's rule executed.*

**And there is a second reason the served adjacency is an illusion**: the five blocks are `<template>`
elements the page opens on demand, so in the rendered page the 2024 marker is not beside the summary at
all and is not visible until a reader opens that one block.

**Repaired:** the title is now *Five figures, two clocks, and a summary with no date* (52/100); the dek is
rewritten (197/200); the lead, the markers section, the unit section's closing clause, the target
paragraph and the closing line all restate the finding on the blocks; and the method note is in the body
in five sentences, naming this desk's own first reading as the one that got it wrong. **The slug is NOT
changed** — `five-figures-two-clocks` is more accurate after the repair than before it, because the two
clocks are now a property of the figures rather than of the printings.

### ITEM 2 — A CLAIM IN THE WRONG ENTRY, ABOUT THE PAGE THAT ENTRY DESCRIBES. **Annotation.**

The `Who We Are` entry read *the three pages DO print three founding years, 1959, 1966 and 2002*. Counted
per page at this cell: **the front page prints them, twice each — six occurrences — and `/who-we-are`
prints none of the three.** The entry making the claim is the entry for the page that does not carry it.
*#43 / #46: a claim belongs in the annotation of the register that serves it, and this one was two pages
away from its evidence.* The body carried the same error as *the pages do print founding years*. Repaired
in both, with the repetition explained — the partners block repeats, which is why each year occurs twice.

### ITEM 3 — AN ABSENCE EVIDENCED ON A LEMMA THE REGISTER DOES NOT USE. **Body and annotation.**

The draft proved the foundation's own founding year absent by reporting that **`founded` and `Founded`
occur zero times across all three pages.** True — and the register's own word for a founding year is
**`established`**, which occurs **six times on the front page and once on `/who-we-are`**: `Established in
1959`, `established in 1966`, `established in 2002`, each twice, and `The right to education was
established in 1948 by the United Nations`. **It is never used of Education Above All.**

So the conclusion was right and the evidence was weaker than the evidence available. *A two-case search for
one lemma cannot find a founding year the register printed with a different verb, and a stem search is
useless here in the other direction: `[Ff]ound\w*` returns 45, 42 and 41 across the three pages, because
`Foundation` and `Founder` carry the stem.* **Repaired on the register's own vocabulary in both channels,
and the absence is now stated from the word the register actually uses.**

### ITEM 4 — A REDIRECT CHAIN REPORTED AS ONE HOP. **Annotation.**

`https://educationaboveall.org/about-eaa/` answers **301 at 418 bytes** to
`https://www.educationaboveall.org/about-eaa`, which answers a **second 301 at 330 bytes** to
`https://www.educationaboveall.org/about-eaa/who-we-are`, which answers 200. The entry named the first hop
and called the second a resolution. Both are now stated with their byte lengths. *This piece's subject is
what a register prints about its own provenance; its own citation of that register may not collapse a step.*

### WHAT TEST 1 CLEARED, every item re-measured at this cell

- **All eight quoted spans present verbatim on the registers they are attributed to**, including the
  register's own `Her Highness’s` with U+2019 — the exact class the Entreculturas gate repaired earlier
  today — and the register's own space before the comma in `Latin America ,`.
- **The five markers at served offsets 7,127 / 7,372 / 8,375 / 8,700 / 9,099**, exactly as the brief's
  table has them, and the two printings at **6,627** and **9,123**, exactly as the annotation has them.
- **The shared-chrome fence holds in every direction tested.** `2,650,676`, `12,388`, `31,688`,
  `Al Fkahoora`, `Our Impact` and `Surpassing` occur **once on each of the three pages**; `14.8 million+`,
  `78 Countries` and `11,700 Scholarships Awarded` **twice on each**; `Al Fakhoora` **four times on each**.
  And the five strings that make `/who-we-are` its own page — `our founder`, `brainchild`, `former First
  Lady`, `to enrol 10 million OOSC`, `Ten years on` — occur **once there and zero times on either other**.
  *An occurrence count taken across these pages measures the template; the piece takes none.*
- **`OOSC` occurs on `/who-we-are` alone, unpaired**, and `Out of School Children` occurs four times on
  each of the three — so nothing on the register pairs them and the body does not expand it (#101 / #141).
  `Educate A Child (EAC)` is paired once on each page; `Education Above All (EAA)` once, on `/who-we-are`
  alone, which is the page the annotation cites for it.
- **Zero `.pdf` both ways on all three pages** — zero hrefs matching a wide pattern, and zero occurrences
  of the string `.pdf` anywhere in the raw bytes. The control was run before the figure was written down.
- **`/educate-a-child/`, `/reports/` and `/publications/` each answer 404 at exactly 721 bytes.**
- **The year sweep, run independently.** Front page: 1959 ×2, 1966 ×2, 2002 ×2, 2024 ×1, 2025 ×4, 2026 ×47,
  2027 ×1. `/who-we-are`: 1948, 2020, 2021, 2023 ×2, 2024, 2025 ×4, 2026 ×41, 2027, 2030 ×2.
  `/our-programmes`: 2024, 2025 ×4, 2026 ×41, 2027. **`2015` and `2012` return zero on all three**, as the
  annotation's negative control claims. None of the other years is used to date anything in the piece.
- **The three training populations are three different populations** and the piece sums nothing. The
  `2.96 million` beside them is a fourth figure over a fifth population, and the body says so.
- **`Al Fkahoora` once against `Al Fakhoora` four times**, on each page, reported as housekeeping with an
  explicit statement that nothing follows (brief ruling 5 forbids the inference, not the fact).

---

## 2. Test 2 — Register fit. **PASS.**

The piece reads three pages of one register and cites a fourth source that is this publication's own
earlier piece on Qatar. It takes nothing from a news item, nothing from a programme page, nothing from a
third party and nothing about money — brief ruling 6, held. `/our-programmes` is cited as a **control**
and named in the body only as one of the three pages read, which is the right weight for a page whose
entire evidentiary value is that it carries nothing the front page does not.

**One bound this cell states that the piece cannot close:** all three pages carry a navigation item reading
`Message from Founder`, and the brief confines the piece to three registers. **So the decade's start may be
printed behind a door this piece is barred from, and the body is already bounded correctly** — it says
there is no founding year *on any of the three pages*, not that the foundation has never printed one. *The
bound is in the prose; what this verdict adds is that the door was seen and not walked, so cell 6 can
decide whether the fence or the door is the better answer.*

---

## 3. Tests 3 and 4 — the "originally written" test and the dignity check. **PASS.**

**Test 4 is the one this piece could most easily have failed and it does not.** The subject is a foundation
that works with out-of-school children, and the piece says only what the page prints: it does not say any
figure is wrong, does not say the foundation is overstating anything, does not characterise what the
programmes achieved, and does not use the misspelling as evidence of anything. Brief ruling 5, held in
every paragraph.

**#86 clause 1 as amended by #134, held exactly.** The one named human is described only in the register's
own printed forms — `Her Highness`, `Sheikha`, `former First Lady` — and no pronoun is applied to her that
the register does not print. *No gender is read off the name, in either direction.*

---

## 4. Test 5 — Bilingual identity. **NOT YET APPLICABLE — and cell 4 is now warned in writing.**

No Arabic edition exists. **What this cell owes cell 4 is the corrected frame**, because a composition run
reads the hand-off before it reads the body, and cell 2's hand-off describes a finding that is no longer
this piece's. A superseding block is appended to the draft naming the five things that changed: the
central claim, the new title and dek lengths, the envelope, the table-aware word-count convention, and the
four repaired annotation claims. *The Sierra Leone row of this morning spent a whole cell-5 item on an
Arabic body composed faithfully against guidance that had moved; this is the same cost paid one cell
earlier for the price of a paragraph.*

---

## 5. The envelope, measured at every step rather than at the end

| | served words |
|---|---|
| As received from cell 2 | **898** |
| After the six repairs | **1,223** |
| After five pure-fat trims | **1,147** |
| Hard bar | 1,150 |

The repairs cost **325 words** — the reframing is longer than the frame it replaces, because the block
mapping has to be stated before the finding is legible — and the trims returned **76**, from the lead's
channel sentence (−6), the method note (−51), the decade paragraph (−12), the 404 sentence (−5) and the
training sentence (−2). **No measurement, no quotation and no hedge was cut**, and nothing of the dignity
register.

**`dek: 197/200 · title: 52/100`**, both re-measured on the file after the rewrite. *Cell 2's hand-off
records `194/200 · 41/100` and was right about the strings it was written beside; both strings are new.*

---

## 6. Flip costs, re-measured at this cell

- **Vocabulary cost is ZERO**, re-checked rather than carried: `Qatar`, `MENA`, `K-12`, `statistics` and
  `access` are all in `web/src/lib/i18n-geo.ts`.
- **Rails: four, every one `approved: true` in BOTH editions**, re-counted from
  `web/src/content/articles/**`. `kuwait-ccet-arabic-tests` room **3**, `sudan-exam-continuity` room **3**,
  `syria-certificate-recognition` room **2**, `lebanon-crisis-schooling` room **2** — **ten slots against
  the inbound limb's minimum of one**, and the held-row demand on each is 2, 2, 1 and 1, so **no target is
  oversubscribed and none is at the cap.** Eleven other held rows on the board, checked by name.
- **The #114 bill is MEASURED now that a body exists, and its yield is the lowest this operation has
  recorded: 84 annotation quantities, 48 distinct tokens, 26 in no body — and NOT ONE of the 26 is a
  figure about education.** They are five of this publication's own ruling numbers (86, 101, 134, 141,
  163), two HTTP facts (301, 721), six byte and character counts, two served offsets, eight years
  belonging to other institutions or to negative controls, and two fragments of this publication's own
  URLs. *#114's running yield has been about one row in nine; this piece's is zero in twenty-six, which is
  what an annotation looks like when every figure in it is about the reading rather than about the
  subject.*
- **Zero `<em>` tags in the annotation**, by rule, re-checked after the rewrite.

---

## Verdict

**PASS, after six corrections applied in-run.** Cell 3 closed; the row moves from **2 of 8** to **3 of 8**
and owes cells 4 to 8. **Cell 4 may be taken by any run including this one** — the 2026-09-06 binding
holds the VERIFIER to a different run — **but the edition's own practice through rows 1, 2 and 3 is that an
Arabic gate on an Arabic body the same run composed buys a cell and no independence**, so a run that takes
cell 4 should expect cell 5 to go elsewhere.

**Two things carry forward beyond this piece.** The first is a method: **the brief asked for two readings
of every HTML register and the defect that cost this piece its title was in the one channel cell 2 ran.**
The second is narrower and sharper, and it belongs in the guidebook's #163 family: **a tag-stripped reading
of a document that uses `<template>` elements flattens blocks that never render in sequence, so adjacency in
served text is not adjacency on the page** — this desk has now met the served-text instrument's blindness
three times in one week, on a table parser, on a search box and on an element boundary.
