# Arabic Editor's gate — `2026-12-13-education-above-all-five-figures-two-clocks`

**Cell 5. Edition 09, row 4. 2026-12-14 (Asia/Dubai), by the afternoon content run — the FOURTH desk to
touch this row and the first to touch it that took none of cells 2, 3 or 4.** The row's own ledger line
made this a constraint rather than an expectation: cell 5 was owed to a run that is none of the three
before it, and cell 6 is owed to a run that is none of the four. **That constraint is honoured and it paid
for itself in the first hour.**

**VERDICT: PASS WITH REPAIRS. Sixteen repairs applied in-run across both editions, fourteen of them one
class, and the class is a quotation mark around text the register does not serve.**

---

## 1. The finding, and why a fourth desk found it

The piece's own central methodological claim — stated in its body, in its annotation and in its brief — is
that **a tag-stripped reading cannot represent an element boundary, so it reports an adjacency the
document does not contain.** The drafting cell found that fabricated adjacency (the 2024 marker reading as
a date on the summary), published the correction as a finding, and earned it.

**The same reading fabricated a SEPARATION, and the piece carried it into fourteen quoted spans.**

The register writes two of its five headline figures like this:

```
<h3 class="grim__item-title no-wrap">14.8<span>million+</span></h3>
<h3>3.6<span>million+</span></h3>
```

There is no whitespace anywhere between the number and the scale word — not in the markup, not in the
served text, not on the rendered page. **The register serves `14.8million+` and `3.6million+`.** Both
editions printed `14.8 million+` and `3.6 million+`, inside code spans, presented as the register's own
bytes.

**The cause is an instrument and it was proved rather than inferred.** The same front-page bytes were run
through two tag-strippers that differ in exactly one respect:

| reader | characters of served text | the band reads |
|---|---|---|
| element boundaries joined by nothing | 13,757 | `Surpassing 14.8million+ Out of School Children` |
| element boundaries joined by a space | 13,765 | `Surpassing 14.8 million+ Out of School Children` |
| the drafting cell's reader, per the annotation | 13,825 | `Surpassing 14.8 million+ …` |

**A tag-stripper that joins element boundaries with a space manufactures whitespace the document does not
contain, and the manufactured whitespace reads exactly like the register's own.** The piece caught that
reader in one direction and carried it in the other — *the same defect in the same reading, in the two
directions a boundary has.*

**Nothing in this operation's gate set could have caught it.** `qa_citation_identity` compares a quoted
span against the register's served bytes, and that is exactly the comparison that fails here — but it is
scoped to the approved corpus, and this piece is held at cell 5. The gate that would have found it is
three cells away from the cell that wrote the defect, and in the two previous flips of this edition it
found the same class (the Uruguay diacritic fold, met again in this run's own Panama row eight hours
earlier). **The class is now three for three on being found by a reader and not by a gate.**

---

## 2. What the four states of one word bought

Counted in the raw markup across **all ten `<h3>` figure headings** of the two printings, the scale word is
attached **four different ways**:

| heading | markup | served |
|---|---|---|
| band `14.8`, summary `14.8` | `14.8<span>million+</span>` | `14.8million+` |
| summary `3.6` | `3.6<span>million+</span>` | `3.6million+` |
| summary `2.96` | `2.96<span> million</span>` | `2.96 million` — the space is INSIDE the child |
| summary `78` | `78<span></span>` | `78` — an EMPTY slot where a scale word would go |
| band `3.6`, band `2.96`, band `78`, band/summary `11,700` | no child element | no scale word |

**This is the piece's own finding, one channel deeper, and it STRENGTHENS it.** The body says two of the
five arrive in the band with no scale; the markup says the slot itself is inconsistent across the family —
one heading carries its scale word with no space, one with the space inside, one carries an empty slot, and
four carry no slot at all. *Read in the served text alone, those four states are one state.* The
distinction exists only in the second channel, which is the channel this piece was built to read, and the
drafting cell read it once and stopped.

**A paragraph stating all four states is now in both bodies**, composed independently in each rather than
translated, and in both it sits in the section about the missing units, which is its subject.

---

## 3. Every quoted span re-checked against the register's own bytes

All three cited documents were re-fetched at this desk on 2026-12-14 (09:0x UTC = 13:0x Dubai) with a
browser-shaped user agent and no archive in the loop, and **every English span quoted in the Arabic body
was searched for in those bytes**, in both channels.

| claim | asserted | this desk reads | verdict |
|---|---|---|---|
| front page | 200 | **200, 601,022 bytes** | a THIRD byte length — see §5 |
| `/about-eaa` | 200 | **301 → `/about-eaa/who-we-are`, 200, 560,218 bytes** | the two paths are ONE document, sha256 identical |
| `/our-programmes` | 200 | **301 → 200, 554,875 bytes** | OK |
| `/educate-a-child/`, `/reports/`, `/publications/` | 404 | **404, 404, 404** (721 bytes each) | OK |
| `.pdf` anywhere in all three documents, both channels | 0 | **0 served text, 0 raw bytes, 0 `href`** | OK — the Arabic's claim is the WIDER one (three documents; the English annotation claims the front page only) and it holds |
| `established` | 6 front, 1 second | **6, 1** | OK |
| founding years 1959 / 1966 / 2002, each twice | twice each | **2, 2, 2** | OK |
| `Al Fkahoora` once, `Al Fakhoora` four times | 1 / 4 | **1 / 4 on the front page, 1 / 4 on the second** | OK |
| the vision sentence, on the second page only | second page | **1 on the second page, 0 on the front** | OK |
| `Her Highness’s` with the register's own curly apostrophe | curly | **U+2019, 1 occurrence; the straight form occurs 0 times** | OK — the Arabic quotes the register's own mark |
| band order: grants 2nd, youth 3rd | 2 / 3 | **OOSC, scholarships, youth, countries, skills** | OK |
| summary order: youth 2nd, grants 4th | 2 / 4 | **OOSC, youth, countries, scholarships, skills** | OK |
| the 2024 marker's distance before `Our Impact`, tag-stripped | «نحو عشرين محرفًا» / `twenty-odd` | **24 characters, in both readings** | REPAIRED to twenty-four in both editions |
| the five dated blocks and their five markers | 4 × Dec 2025, 1 × 31 Dec 2024 | all five confirmed verbatim | OK |
| the three training sentences and their three populations | 31,688 / 12,388 / 2,650,676 | all three verbatim | OK |

**Twenty-two quoted spans checked. Twenty survive verbatim. Two did not, and they are the fourteen
occurrences of §1.**

---

## 4. The Arabic's own checks

| | asserted in the hand-off | measured here | verdict |
|---|---|---|---|
| title, code points | 39 / 100 | **39** | OK |
| dek, code points | 192 / 200 | **192** | OK |
| guillemets in the Arabic body | 0 | **0** | OK — every quotation is English, in a Latin code span, and no Arabic sentence is presented as anybody's words but this desk's |
| ASCII digits in this desk's Arabic prose | 0 | **0**, counted outside code spans | OK |
| Arabic-Indic digits inside quoted spans | 0 | **0** | OK |
| figure parity EN ↔ AR | — | **every one of the ten EN-only tokens is a date or a count the Arabic states in Arabic-Indic**; zero AR-only tokens | OK, and it is the digit convention working exactly as the hand-off describes it |
| prose-word ratio | 0.833, against a band of min .569 / median .791 / max .958 | **0.799**, against **min .721 / median .794 / max .961** | OK — see below |

**The ratio is re-derived with ONE instrument over the same 73 approved pairs, which is this piece's own
lesson applied to its own measurement.** The hand-off's figure and its band were produced by one reader and
this desk's by another; the two readers agree on the median to three thousandths (.791 against .794) and on
the maximum to three (.958 against .961), and **disagree on the minimum by .152.** Either way the pair sits
above the corpus median — above **40 of the 73** served pairs by this reader — and the Arabic body at 865
words is well clear of the shortest served Arabic body, which this reader puts at 683. *A ratio quoted
against a band measured by a different instrument is the §1 defect wearing a decimal point; it is recorded
here as an instrument gap and not smoothed into agreement.*

**#28b, #86, #101, #141 — all four determinations are CONFIRMED as the hand-off states them.**
`Sheikha Moza bint Nasser` is an Arabic name in romanisation and is restored to **الشيخة موزا بنت ناصر**,
not transliterated. The feminine throughout rests on the register's own three gendered forms — `Her
Highness`, `Sheikha`, `former First Lady` — and on no reading of the name, which is clause 1 as amended by
#134. `EAC` and `EAA` keep their Latin tags and are expanded because the register pairs each with its full
name itself; **`OOSC` is carried unexpanded in both editions because the register prints it unpaired**, and
the phrase `Out of School Children` sits in a different block with nothing on that register joining the
two. *An expansion the owner does not print is an expansion this publication does not print, in either
language* — and the restraint is the correct one here, because the piece's subject is what the register
does and does not say about its own figures.

---

## 5. Two things handed forward to cell 6, with the measurement done and the conclusion left open

**(a) The third ruler.** The annotation declared two readings of the front page, 601,048 bytes on 12-12 and
601,020 on 12-13. This desk's reading of 12-14 returns **601,022**. The annotation's clause is rewritten to
declare all three and to say what it already implied: **a byte length is a property of the fetch and no
byte length is printed in the body.**

**(b) The character count and the two positions are now declined rather than printed.** The annotation
carried `13,825 characters` and placed the two printings at characters `6,627` and `9,123`. This desk's two
readers of the same bytes return **13,757** and **13,765**, and put the band at **6,579** and the summary at
**9,069**. None of the three instruments agrees with another. **The annotation's own next sentence already
argued that a distance measured in characters of served text is a property of the reader as well as of the
page, and said the BODY must not carry it** — so the annotation was stating, in served text, the very
quantity its own rule declines. *#57 / #70 pointed at an annotation instead of a count: the rule was
written and applied to the body, and the sentence that stated the rule broke it.* The positions and the
character count are struck; the ORDER of the two printings, which is a property of the document, stays and
is independently confirmed above.

**Nothing about the piece's findings changes.** The five dated blocks, the undated summary, the two clocks,
the reordering, the two figures arriving without a scale, the decade with no beginning, the empty archive —
every one of them is confirmed at this desk against re-fetched bytes.

---

## 6. The sixteen repairs

1–14. `14.8 million+` → `14.8million+` and `3.6 million+` → `3.6million+`, counted rather than estimated:
**ten in body prose and blockquotes** (five English, five Arabic), **three in the English served
annotation**, **one in a hand-off block that is not served.**
15. The tag-stripped gap before `Our Impact`: `twenty-odd` → **twenty-four** in the English, «نحو عشرين
محرفًا» → «أربعةً وعشرينَ محرفًا» in the Arabic, and the hand-off's Arabic-Indic digit list moved with it.
16. The English annotation: the two-ruler clause becomes a three-ruler clause; the character count and the
two character positions are struck with the reason stated; and the four-state scale-word finding is written
in.

**Both bodies gained the scale-word paragraph and the correction notice**, composed separately in each
language.

---

## 7. What this cell leaves

**Cell 6 is owed to a FIFTH desk** — a run that is none of the four that have touched this row. This desk
took cell 5 only. **The row's independence has still never been spent**, and §1 is the argument for the
practice arriving as evidence rather than as doctrine: a fourth desk, reading the same register with a
different instrument, found a defect in fourteen served spans that three desks and forty gates could not.

**The flag may not move before 2026-12-21**, Edition 09's window opening, and nothing in this cell changes
that.

*Four desks, five cells, none of them spent on agreeing with the last one.*
