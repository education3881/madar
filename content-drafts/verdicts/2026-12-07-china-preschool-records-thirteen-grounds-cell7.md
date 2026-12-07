# Cell 7 — `2026-12-07-china-preschool-records-thirteen-grounds` · 2026-12-07, the daily run

**The hero still drawn, the og card rendered, the pair placed HELD with both assets withheld from
`dist`, and the whole flip bill MEASURED, PAID and PROVED before the flag moves. The row goes from
6 of 8 to 7 of 8 and owes nothing but its flag, due 2026-12-13.**

---

## 1. THE STILL WAS DRAWN TWICE, AND THE SECOND DRAWING EXISTS BECAUSE SOMEBODY LOOKED AT THE FIRST

The drawing is fourteen horizontal rules from one left origin at x = 150, **every length a character
count taken from the register's own served text**: Article 23's six grounds, Article 24's seven, and —
alone in the band between them — Article 3's single sentence fixing what the record holds. Thirteen
grounds, **227 characters in all**; one sentence for the content, **49**.

**THE FIRST VERSION WAS GEOMETRICALLY CORRECT AND ITS OWN `aria-label` WAS FALSE.** It put all
fourteen rules at a uniform pitch of twenty-eight pixels and said *six are grouped at the top and
seven at the bottom, with a single longer rule on its own in the gap between the two groups.* Rendered
to PNG and looked at, **what a viewer sees is one evenly-spaced column of fourteen.** The grouping the
label asserted was a fact about the register, not a fact about the picture.

*This is the class three cell 8s of Edition 06 found in already-served artefacts — Georgia's wrong
ordinal, Lebanon's false superlative about four uprights, Malaysia's two rules described as symmetric
when one touched and one stood fourteen pixels clear. **It is the first time it has been caught before
the asset reached the collection, and the instrument was the eye.*** Nothing in the forty gates renders
an SVG and compares it to its own `desc`.

**The repair went into the DRAWING and not into the prose**, which is the opposite of Malaysia's call
one day earlier and for the stated reason: there the disagreement was about a part that measured
nothing, so the prose lost; **here the grouping is a structural fact of the instrument — two articles,
two lists — and a drawing that hides it is the weaker artefact.** The band between the groups is now
**76 pixels clear on each side against a pitch of 28**, a ratio of 2.71, and the `desc` names that
ratio as *the only thing in the drawing chosen rather than measured.* The scale also moved from 8 to
**16 pixels per character**, which changes no relation and uses the canvas: the longest rule now
reaches x = 934 of 1200 instead of x = 542.

**TWENTY-THREE ASSERTIONS WERE RUN OVER THE `desc` AGAINST THE PARSED GEOMETRY, 23 PASS, 0 FAIL**,
including the four the prose could most easily have got wrong:

| the claim | the geometry |
|---|---|
| the held sentence is the single longest rule on the page | 784, and nothing else reaches it |
| it is longer than **every one** of the thirteen grounds | longest ground 416 |
| it is **NOT** longer than the two longest put together | 416 + 416 = **832 > 784**, and the desc says so |
| **three** rules tie at the shortest length and only **two** are orange | 208 × 3; Article 24's third ground is thirteen characters and is **not** open |

*That last row is the drawing's honest half. Orange encodes a clause that ENDS OPEN and length encodes
characters, and the two properties are independent — so the desc states the tie and names the ink rule
that shares it, instead of writing a superlative the picture refuses.*

**Card rendered** with `web/scripts/make-og-card.mjs`: 1200×600, palette PNG, **565 bytes**, in family
with its siblings at 344 and 1,355. **Both assets are WITHHELD**: the build reports *withheld 12
asset(s) for 6 held piece(s)*, up from 10 for 5.

## 2. THE PAIR IS PLACED, AND THE FIRST BUILD RED ON THE ALT

Both editions moved from `content-drafts/drafts/` into the collection with the hand-off section
stripped, each carrying a `hero:` block whose `alt` is the still's own `desc` — **2,201 characters in
English and a composed Arabic rendering of the same measurements, not a translation of the English
sentence order.**

**The first build exited 1 on `js-yaml`**, *bad indentation of a mapping entry*, at the alt's column
1,354: the desc writes the register's open-ended clause in back-quotes and the alt had rendered them as
**double quotes inside a double-quoted YAML scalar.** One character class, caught by the build in eight
seconds. *The guard that failed was my own: the conversion asserted that no OTHER double quote appeared
in the alt and the quotes it had just introduced were not other.* **An assertion that exempts the thing
it just did is not an assertion.** Repaired to single quotes; `npm run build` **exit 0**, and
`qa_pair_frontmatter` CLEAN with the pair counted among the held.

## 3. THE BILL, MEASURED AGAINST THE SERVED BODIES AND PAID IN FULL

**(a) Annotation provenance — 30 quantities in 12 distinct tokens, re-measured here and agreeing with
cell 6 to the digit**, by importing `qa_annotation_figures` and replacing only its population, so the
two readings cannot disagree about method. Twelve rows written.

**ZERO OF THE TWELVE IS A FIGURE ABOUT EDUCATION**, and this is the limit case rather than a bad day:
the instrument this piece reads **states no figure about any child, any kindergarten or any sum of
money** — every number in it is a clause number, a period or a level count, all of which this gate's
licences already strip. So the whole bill is apparatus about the FETCH: **one HTTP status, five byte
counts and six character counts** — and **six of the twelve exist only because the piece publishes BOTH
desks' readings of the same bytes side by side.** #114's measured yield over the five pieces before
this one was roughly one row in nine; here it is **zero in twelve**, and the licence recording that is
written into the register as `licence_a6_added`.

**And the rows are twelve of twelve POSITIVE READS, not UNTRACED**, because every figure was taken by
this operation today and the Verifier re-took them: **the three byte counts and the three sha256
digests reproduce to the digit at a second desk, and the three character counts do not** — 3,860 /
2,177 / 921 here against the drafter's 3,882 / 2,182 / 926. *Ruling #167 met in a second lane and
recorded in each row's own words rather than left for a reader to infer.*

**(b) `claim-registers.json`: 450 → 453.** All three `moe.gov.cn` URLs were absent, read from the file
and not quoted from a sentence (the 2026-12-02 Brunei lesson). Emitted on a **flags-flipped scratch
tree**, because the emit halves are blind to a held piece exactly as the check halves are.

**(c) `citation-identity.json`: 323 → 326**, same three URLs, same scratch tree.

## 4. PROVED BEFORE THE FLAG

The scratch tree carries both editions at `approved: true` and the three registers paid, and all three
flip-sensitive gates were run on it:

```
OK    qa_annotation_figures — every annotation quantity is in its own body or carries a provenance
CLEAN qa_claim_registers    — every one of 438 cited registers has a dated observation
CLEAN qa_citation_identity  — every one of 311 quotation-bearing registers has a dated reading on file
```

**438 and 311, against 435 and 308 on the held tree: exactly the three URLs, counted by the gates
themselves rather than by this desk.** The registers stand at **453 and 326 rows**, which is the number
cell 6 predicted from 450 and 323 six hours earlier, to the digit. The same three gates are CLEAN on
the real tree with the flags still false.

*A payment shown is one command more than a payment claimed, and the run that moves this flag on
2026-12-13 should discover no cost at the gate — the technique that has made seven consecutive flips
of this publication cost nothing.*

## WHAT CELL 8 INHERITS

1. **The flag, and nothing else.** Due 2026-12-13, the edition's last day.
2. **A FOURTH RAIL may be owed.** `2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty`
   ships 2026-12-11; if it has shipped by then, add it — the province's accreditation instrument beside
   the nation's record instrument, both ECE. **If it has not, leave it out**, per the 2026-11-29
   binding.
3. **RE-READ THE RAIL CAP FROM DISK ON THE DAY.** A rail cap is a property of the board on the day and
   not of a piece, and five rows ship between now and then. **Write down in the verdict which
   permissible slots this flip did NOT spend**, which is the only mechanism that has protected a held
   row's last target twice.
4. **Re-run the raw-bytes sweep over BOTH SERVED BLOCKS**, body and annotation. Cell 6 swept both and
   found the annotation carrying 20 absences nobody had looked for; the body has since moved by four
   corrections and the annotation by eighteen repairs.
