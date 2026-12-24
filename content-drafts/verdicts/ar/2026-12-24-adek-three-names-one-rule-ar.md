# Arabic Editor's gate — `2026-12-24-adek-three-names-one-rule`

**Edition 10 · row 10 · cell 5 · judged 2026-12-24 by the SECOND CONTENT RUN of the Dubai day.**

**Verdict: PASS WITH REPAIRS. FIVE items, all five applied in-run, and THREE of the five are defects in the
ENGLISH edition that only the Arabic gate was positioned to find.**

## Independence, stated as it was at cell 3

**This desk composed the Arabic and is gating it.** Permitted — the 2026-09-06 rule binds the Verifier at
cell 6 — and the Edition 09 row 10 of 2026-12-22 ran commission through Arabic gate in one run. **So this
cell was spent on the one test that does not depend on whose eyes are reading: Test 1, which is mechanical.**
Every quotation in both editions was compared against the registers' own served bytes by program. *Test 1 is
the only one of the five a composer can run against their own work and still learn something, so it is where
the cell went.*

## Test 1 — Source fidelity. **PASS after items 1 to 3, and it FAILED on first running.**

Every `«»` span and every single-asterisk Latin run in both drafts was extracted and matched against the
served bytes of all four register documents, after two transforms named in the annotations — tag removal
with no separator, then entity unescaping.

**THE ARABIC CAME BACK CLEAN AT 7 OF 7 AND THE ENGLISH DID NOT.** The register's two editions do not write
the same characters, and the drafts had assumed they did:

| | the register writes | the draft had written |
|---|---|---|
| the English edition's quotation marks | **U+201C and U+201D**, typographic | ASCII `"` |
| the English edition's apostrophe, in *ADEK’s* | **U+2019** | ASCII `'` |
| the **Arabic** edition's quotation marks, in the same sentence | **plain ASCII `"`** | ASCII `"` — **correct** |

**So the Arabic edition of this register writes a plain quotation mark where its English edition writes a
typographic one, inside the very sentence both editions publish.** Every English-register quotation in both
drafts was non-literal, in the body and in the annotations, and every Arabic one was exact.

*This is the Uruguay flip's lesson arriving from the other side. There, the English annotation had folded
the diacritics out of its Spanish quotations while three other channels carried them. Here, nothing was
folded — a character the register does not use was supplied from the keyboard, in the channel where it looks
most ordinary.* **And it would have been caught at cell 8 by `qa_citation_identity`, after the flag moved, or
not at all.**

**Items 1 to 3 repaired it in both editions**, with the asymmetry written into the English annotation in so
many words, so a reader is told that each edition is quoted from its own bytes and that neither character
set is carried across. **Re-run after repair: every register quotation in both drafts is a literal substring
of the bytes the register served this desk**, with the remaining regex misses being adjacent-italic artefacts
of the checker and this desk's own emphasis, inspected one by one.

## Test 2 — Register fit. **PASS.**

Gulf fusha on a Gulf subject, voweled to the corpus's standard. The institutional vocabulary is the
register's own throughout — «الطلبة أصحاب الهمم», «أصحاب الهمم», «التعليم الدامج لجميع الأطفال», «تعليم
أصحاب الهمم» — and not one of those four is a coinage of this desk. **No decorative classicism**: the piece
never reaches for «المجتمع» or «المستقبل» where the English was specific, because the English was specific
about a field name and an anchor element and the Arabic says `field-navigationtitle` too.

## Test 3 — The "originally written" test. **PASS, and it is this version's strongest property.**

**The Arabic is not the English edition's sentences in Arabic words, and the reason is structural rather than
stylistic: it is composed about the ARABIC face of the register.** It opens from the edition that names
itself with **one** name and reads the English edition as the second surface; the English version opens from
the edition that names itself with **three** and reads the Arabic as its control. **The headings are
reversed and the facts are identical**, which is what makes the asymmetry carryable under #42 — what the
pair shares is every measurement, and what differs is only which surface leads.

*An Arabic version that led with the English page's three names would have been a translation of a finding
about somebody else's document. This one is a reading of the document its own readers load.*

## Test 4 — The Arabic dignity check. **PASS, and item 4 was found here.**

A senior Arabic-reading educator in Abu Dhabi would find the facts exact and the posture neutral: neither
«أصحاب الهمم» nor «التعليم الدامج» is preferred, glossed or corrected, both are the register's, and the only
standard applied is the one the register states and sources to a federal law. Nothing is claimed about
provision, about the children, or about anyone's intent.

**Item 4 is the English edition's and it is the one the Arabic gate exists to catch.** The English body
rendered the Arabic rule sentence into English and **wrapped the rendering in Arabic guillemets** — *the term
«students of determination» is used to refer to those receiving education* — so a string no register ever
wrote stood inside the register's own quotation mark, in the edition least able to notice. **Repaired to a
marked rendering with the quotation marks removed and the rendering declared as this desk's.** *That is the
GCC gate's class exactly, a quotation mark around text no register wrote, and the second instance in this
edition's work.*

## Test 5 — Fit with the bilingual identity. **PASS.**

Six annotations composed in Arabic, not rendered from the English, each carrying the literal substrings the
body quotes and, for the two counted documents, the counting method and its window. **The Arabic version
carries a measurement the English one cannot carry as naturally**: that «أصحاب الهمم» stands in all ten
occurrences and is never replaced, so the distinction is additive in Arabic and substitutive in English —
the thing the brief named as the single likeliest error in the piece, now stated in both editions and in the
language that makes it visible.

## The five items, all applied in this run

1. **The English register's quotation marks**, U+201C and U+201D, written as ASCII in the English body's
   blockquote and in its first annotation, and in the Arabic edition's quotation of the same English
   sentence. Repaired in all four places, with `&ldquo;` and `&rdquo;` in the annotations where the corpus
   uses entities and the literal characters in the bodies where the corpus uses literals.
2. **The English register's apostrophe**, U+2019 in *ADEK’s Students of Determination initiative*, written
   as ASCII in both editions' bodies and annotations. Repaired in all four places.
3. **The asymmetry itself was undisclosed.** Both drafts now say that this register's two editions write
   different quotation characters in the same sentence, and that each edition is therefore quoted from its
   own bytes. *An annotation that records only the figure and not the character set it was read in leaves
   the next desk to rediscover this.*
4. **Arabic guillemets around an English rendering** — Test 4 above.
5. **The YAML escape the corpus does not use.** The Arabic draft carried **eighteen** `\"` backslash escapes
   inside double-quoted annotations; **no shipped file in this corpus uses that escape**, which uses HTML
   entities instead. All eighteen replaced with `&quot;`, matching the English edition of this same piece
   and the forty-five pairs already published. **Both editions' frontmatter was then parsed with a YAML
   parser and both load**, fifteen keys, six sources, four rails, `approved: false`. *A convention a corpus
   does not have is a convention the next instrument has not been taught.*

## What cell 6 should go after, in addition to the English verdict's four

- **The transform chain.** Every quotation here was verified after tag removal **with no separator** and
  entity unescaping. A quotation written across an element boundary is literal under that chain and not
  under a gentler one. **Try the gentler one** and see whether any span survives only by the stronger.
- **The Arabic register's ASCII quotation mark.** Verified in one sentence of one document. **It is not
  verified as a property of the Arabic register**, and no sentence claims it is — but cell 6 can widen it
  cheaply over the four documents already on disk.
- **«التعليم الدامج»** is the register's phrase and this desk renders it nowhere. Confirm that the Arabic
  body never glosses it, because a gloss would be this desk choosing between two terms it has promised not
  to choose between.
