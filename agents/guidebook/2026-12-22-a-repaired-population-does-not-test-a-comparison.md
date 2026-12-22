# Ruling #180 — A repaired population does not test a comparison, and the blindness underneath may be larger

**Filed 2026-12-22 by the daily run's QUALITY function, closing standing-queue item 211 at zero days and
raising item 212 out of the repair itself.** Seventy-eighth member of the **assertion-discipline** family.
Third repair to `qa_annotation_figures` in six days on one blindness, and the first to touch the limb that
actually decides the gate's verdict.

---

## The statement

**A GATE IS A POPULATION AND A COMPARISON, AND THE TWO FAIL SEPARATELY. REPAIRING WHICH TOKENS ENTER THE
POPULATION SAYS NOTHING ABOUT WHETHER THE COMPARISON CAN READ THEM — SO A FAMILY OF REPAIRS CAN RUN FOR DAYS
ON ONE BLINDNESS AND NEVER REACH THE LIMB WHERE THE VERDICT LIVES.**

And its second half, which cost more than the first:

**REMOVING ONE BLINDNESS FROM A COMPARISON CAN REVEAL AN OLDER BLINDNESS IN THE SAME COMPARISON, BECAUSE THE
FIRST WAS MASKING THE SECOND — AND THE REVEALED ONE MAY BE LARGER THAN THE ONE JUST REPAIRED.** A token that
could not match at all could not match *coincidentally* either.

## How it was earned

`qa_annotation_figures` has two limbs. `quantities()` decides what is a quantity — the **population**. Then
`sweep()` decides whether each quantity is printed in its own body — the **comparison**, and the thing the
gate's one printed sentence is actually about.

Six days of repairs, all to the population:

| | date | limb | what |
|---|---|---|---|
| **#175** | 2026-12-16 | licence (b), the identifier boundary | `isalpha()` is true of every Arabic letter, so «و38,084» read as an identifier. 744 quantities silently dropped |
| **#178** | 2026-12-19 | licence (a), the year patterns | Latin `\b` cannot match «و2005». Went **loud** because #175 had removed what was dropping those tokens twice over |
| **#180** | 2026-12-22 | **the comparison** | `"in_body": tok in body` — a literal substring test of a Latin-digit token against a body that may be written in another numeral system |

**Nobody asked, in either of the first two, whether the comparison beneath the licences read Arabic.** #178's
own ruling says *grep the file for `\b` before believing any boundary in a bilingual corpus*, and the
instruction is correct and could not have found this one: the `in_body` test contains no boundary, no regex
and no character class. It is the word `in`.

**The cost, as it fell due.** An Arabic body printing «١٨٢٬٧٥٦» satisfied this gate for **zero** of its own
figures while printing every one of them to its reader. It surfaced on
`2026-12-14-dubai-cares-framework-only-one-is-searchable`, held at 7 of 8, whose flip failed **nine**
quantities of which **seven are printed in that body in the sentences the annotation names** — and that row
was Edition 09's entire margin, so the board read one row deeper than the calendar needed while the spare row
and the blocked row were the same row. **The blindness was 167 days old and latent in three served pieces**:
exactly five of 95 Arabic bodies contain any Arabic-Indic digit, and three of the five pass today because
their own figures are either registered or also printed in Latin somewhere.

*The configuration that exposes it is narrow — an annotation and a body disagreeing about numeral system —
and the first piece in this operation's history to hold that configuration was held rather than served.*

## The repair, and why its SHAPE is the transferable part

`NUMERAL_FOLD` translates Arabic-Indic `U+0660`–`U+0669`, **extended** Arabic-Indic `U+06F0`–`U+06F9`,
`U+066C ARABIC THOUSANDS SEPARATOR` → `,` and `U+066B ARABIC DECIMAL SEPARATOR` → `.`, applied to **both**
operands.

**It is 1:1 and length-preserving, and that is a safety proof rather than a style.** A character-wise
substitution that preserves length satisfies `tok in body ⟹ fold(tok) in fold(body)`, so the change is
**monotone**: satisfactions can only rise and **no quantity that passed this gate yesterday can fail it
today.** That is what made it shippable in one commit with **no provenance bill at all** — the opposite of
#175, whose widening made the population bigger and had to be paid in the same commit with 31 rows.

**The item's own wording prescribed the wider repair and was declined.** It said *drop `U+066C`*. Dropping
separators on both sides would let an unseparated `182756` in a body satisfy a `182,756` annotation.
Translating them is narrower, fixes exactly the blindness and widens nothing. *A repair prescribed in a queue
row is a hypothesis; the row is not the author.*

**The scripts are NAMED, per #175, and the extended block is folded although this corpus does not use it.** A
numeral system a fold does not name is one the gate is still blind to, and naming it cost ten entries in a
translation table. **A bite was then written for that branch specifically** — `۵۳۷٬۱۲۴` in a body against
`537,124` in an annotation — because *a branch folded on reasoning alone is a claim and not a repair.*

### Proved both ways, three bites and a reverted control

| | pre-repair | post-repair |
|---|---|---|
| control, the 83 approved pieces untouched | **exit 0**, 9,528 quantities, in-body **6,204** | **exit 0**, 9,528 quantities, in-body **6,231** |
| bite A — Arabic-Indic body figure, Latin annotation token | **exit 1**, names `40,894` | exit 0 |
| bite B — `81,273`, absent in Latin **and** folded Arabic-Indic | exit 1 | **exit 1 — the gate still bites** |
| bite C — **extended** Arabic-Indic body figure | **exit 1** | exit 0 |
| reverted | — | exit 0, tree `diff`s byte-identical |

Every injection was asserted to have changed the file before the gate was run on it (09-14). Full build after
the repair: **exit 0, zero FAIL and zero REFUSED of forty gates, sitemap 254.**

## The control's own delta, which is a finding and lands on one piece

In-body satisfactions rose **6,204 → 6,231** on the **served** corpus with the population unchanged. So **27
quantities were printed in their own bodies all along and this gate could not see them** — every one `[ar]`,
every one already carrying a hand-written provenance row, and **26 of the 27 on a single piece,
`2026-12-14-panama-five-numbers-read-as-zero`.**

*The piece whose subject is five numbers a register read as zero is the piece whose own figures this gate read
as absent.* Those 26 rows are now unnecessary. They are **named and not retired**: an unnecessary row is not
a wrong row, and #179 is the ruling that says a register's size is evidence of nothing.

## The second half — what the repair revealed

With the fold in place, row 5's nine failures went to **zero**, and item 211 had predicted **seven**. The
difference was run down rather than banked. **The two extra are a pair of `28`, and the only occurrence of
`28` in that body is inside «٣٢٨», a different number.** `in_body` has no digit boundary and never had one:
`'28' in body` is true of any `128`, `280` or `1,284`, in either script.

**Priced before any decision:**

| | |
|---|---|
| in-body satisfactions, plain substring | 6,231 |
| in-body satisfactions with a non-digit required on either side | 5,484 |
| satisfied **only** by sitting inside a bigger number | **747 — 12.0%** |
| across | **73 of 83 served pieces**, 355 `[en]`, 392 `[ar]` |
| already carrying a provenance row | 11 |
| so a boundary would red the build with | **736 new unsatisfied rows** |
| of the 747, tokens of one or two characters | **639** |

**Not repaired, and the reason is the arithmetic.** A boundary is **not monotone** — it converts satisfied
quantities into failures — so it cannot ship without its 736-row bill, and 639 of the 747 are one- or
two-character tokens where a coincidental substring is near-certain. **Nothing served is wrong**: the
artefacts are right and the gate is merely weaker than it reads, promising *printed in its own body* and
delivering *appears as a digit sequence somewhere in its own body*. Standing-queue item **212** carries the
measurement so the run that takes it inherits a bill rather than discovering one (#176).

**Row 5's two `28`s were paid instead, with ONE register row**, keyed on `slug` and therefore covering both
occurrences and both editions. Disposition **NOT A QUANTITY**: both are «الحكم 28ب», a citation of this
publication's own ruling 28b — licence a3's class from 2026-10-27, arriving in **Arabic** for the first time
and therefore invisible to licences (c) and (d), whose pointer vocabulary is Latin only. That is
standing-queue item 209's measured class with this publication's own pointer word «الحكم» added to it.
**The row is written rather than left to the gate's own green light, and that is the point of it: after the
fold the gate reports those two as printed in their own body, and they are not.**

## Where it sits

- **#175 and #178 are its siblings and its cause** — same file, same alphabet assumption, six days, and both
  in the population. This is the first in the comparison.
- **#163's family, one limb further in.** #163: an instrument's silence about a property it does not extract
  is not evidence the property is absent. #177: an instrument's flattening is not structure. #179: an
  instrument's output about a property it *does* extract is not evidence about why. **This: an instrument's
  verdict about two operands is not evidence about either, when it cannot read one of them.**
- **#176's method is what priced both halves** — import the gate, replace the one name that is the population,
  read back the list the gate itself calls unsatisfied. Used here three times: to reproduce the nine before
  repairing, to measure the 27 after, and to price the 747 instead of guessing it.
- **The monotonicity argument is new to this register** and is the cheapest thing in the ruling: *before
  shipping a change to a comparison, ask whether it can only loosen. If it can only loosen, it needs no bill;
  if it can tighten, it needs its bill measured before the commit, not at the gate.*

## Standing instruction

**Of any check, ask the two questions separately: what enters the population, and how are the two operands
compared.** A repair to the first is evidence about the first alone. And having repaired a comparison, **ask
what the repaired blindness was hiding** — measure underneath it before calling the fix complete. Twelve per
cent of this gate's satisfactions turned out to rest on a substring of a bigger number, and nobody had asked
in the 59 days the gate had existed.
