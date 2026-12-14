# Ruling #174 — a shared normaliser cannot see the class it normalises away

**Filed 2026-12-15 (Asia/Dubai) by the daily run's content function, out of Edition 09 row 4's cell 6.**
Earned by a verdict, per the founder directive of 2026-11-26: a numbered ruling only when a verdict
produces one.

## The rule

**AN IDENTITY CHECK THAT NORMALISES BOTH SIDES OF ITS COMPARISON IS STRUCTURALLY BLIND TO EVERY DEFECT
THAT LIVES INSIDE THE NORMALISATION, AND IT REPORTS THAT BLINDNESS AS A CLEAN PASS.** Normalising both
sides is the right answer to *which side was cleaned?* and it is not an answer to *are these the same
bytes?* — so a check built that way measures agreement in the coarser alphabet and says nothing whatever
about the finer one. **The kernel of the normaliser is the kernel of the check** (#126), and where the
subject of a piece lives inside that kernel, the check is not weak evidence about it; it is no evidence at
all.

## The case

`2026-12-13-education-above-all-five-figures-two-clocks` is a piece about **how one register attaches
characters**: a scale word joined to its figure four different ways across ten headings, with the
distinction visible only in the markup. Its cell 6 found **six quoted spans that were not the register's
own characters**:

| the drafts printed | the register serves |
|---|---|
| `Al Fkahoora : 31,688 …` | `Al Fkahoora:` + **one U+00A0** + `31,688 …` |
| `Innovation Development : 12,388 …` | `Innovation Development:` + **two U+00A0** + `12,388 …` |
| `Educate A Child : 2,650,676 …` | `Educate A Child:` + **one U+00A0** + `2,650,676 …` |
| `… and Latin America , supporting …` | `… and Latin America, supporting …` |
| `has worked across 78 countries` | `has worked across` + **U+00A0** + `78 countries` |
| `… and employment opportunities.` | `… and employment` + **U+00A0** + `opportunities.` |

One cause, in two halves: **a tag-stripper that joins element boundaries with a space**, which manufactures
whitespace the document does not contain, and **a whitespace collapse**, which destroys the distinction
between U+00A0 and U+0020. And one of the six was defended in writing — *the space before that comma being
the register's own* — with the cell-2 hand-off adding *Checked by substring against the served bytes.*

**`qa_citation_identity` printed CLEAN at 348 quotation-bearing registers on the same build.** It is the
one assertion in this repository whose stated subject is *is a quoted span still the document we cited*,
and it is blind here by construction, with the reason written in its own docstring:

- `agents/tools/qa_citation_identity.py:261-270` — `norm()` runs `unicodedata.normalize("NFKC", …)`, which
  **maps U+00A0 to U+0020**, folds typographic punctuation, then collapses all whitespace, **on both sides**
  — deliberately, *"so a match cannot be an artefact of which side was cleaned."*
- `agents/tools/qa_citation_identity.py:272-277` — `served_text()` replaces every tag with **a space**,
  which is the identical transformation that manufactured `Latin America ,`.

**So the gate reads the register exactly as the defective instrument read it, and agrees with itself.**

## Why this is not a bug in that gate

The gate was built for a register that **rewrites a sentence** — the soft death at HTTP 200, where a
quotation attributed to a page is no longer on it. Against that failure, normalising both sides is
correct and the alternative is worse: an exact-bytes comparison would red the build every time a publisher
changed a dash or a publishing platform re-wrapped a paragraph, and the operation would switch it off
inside a week. **#113's lesson holds — a check's boundary belongs where the boundary can be made** — and
this one made its boundary in the right place for its own question.

What is wrong is the inference the operation drew from its silence. *CLEAN at 348 registers* was read, for
twenty instances across two days, as *the quotations are the register's own.* It never said that. It said
*the quotations are the register's own words.*

## What follows, and it is a practice and not an instrument

1. **A piece whose subject is a register's characters must have one reading that collapses nothing.**
   Fetch, strip tags **joining with nothing**, `html.unescape`, and **do not touch whitespace**. Compare by
   substring against that. It costs one function and it is the only reading in which this class exists.
2. **An element boundary is not a space and must not be rendered as one.** Where a quotation crosses one,
   the only safe join is the empty string; if that produces an unreadable run, the quotation is crossing a
   boundary and the prose must say so rather than paper over it.
3. **A claim that a character is the register's own is a claim about somebody else's bytes** (#112) and may
   not be evidenced by a check whose two sides passed through one cleaner. *A substring test between two
   outputs of the same destroying step cannot fail.*
4. **State the normalisation ledger beside any count of quoted spans** (#159). A count of *N comparable, 0
   absent* is a count in whatever alphabet the normaliser left, and until it names that alphabet the number
   has no units.
5. **A non-breaking space is quoted, not translated.** The corpus already carries U+00A0 in both editions
   of `2026-12-05-hong-kong-enrolment-one-level-crosses`, so the precedent exists; where a register serves
   one inside a quoted span, reproduce it and name it in prose, **because an invisible character needs
   prose or it is not served evidence at all.**

## The family, and the amendment

This joins the instrument-blindness family — **#163** (*an instrument's silence about a property it does
not extract is not evidence that the property is absent*), **#126** (*every ruler is a projection and every
projection has a kernel*), **#150** (*a block range is not a script*) and **#124** (*a check's capture has a
ceiling and a ceiling reads as a clean pass*).

**It amends #163 in one direction rather than restating it.** #163 is about a property an instrument does
not extract. This is sharper and worse: the property IS extracted, by both sides, and then **deleted from
both sides by the same step**, so the comparison is not silent — it is *affirmative*, and it affirms
agreement in an alphabet nobody chose. *A silence invites a second look. A green pass does not.*

## The control this ruling owes its own next run

The class is 20 instances in two days and the population is already served. **Take one served piece that
quotes an HTML register, re-fetch, and compare its quoted spans against the served bytes with no NFKC, no
punctuation fold and no whitespace collapse.** If the corpus is clean, the blindness has cost nothing and
the question closes by measurement. If it is not, the row is a DEFECT and not a feature request. *The
founder directive forbids a new assertion unless a served page is wrong now, which is exactly why the
measurement comes first.*

## And the ruling's own filing run reproduced the class it was filing

The same cell's first year sweep of the same register reported **1959, 1966 and 2002 absent from the front
page** — the three years the piece reports as present there — because its boundary class
`(?![0-9.,])` rejects a year followed by a comma, and every one of the three is printed as `in 1959,`.
**The absence was manufactured by the boundary and read exactly like a finding.** It was caught by a
control run only because the answer contradicted the draft. *The Verifier that came to find an instrument
defect built one, one pattern away from publishing its own absence as a correction.*
