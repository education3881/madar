# Verifier's verdict — `2026-12-13-education-above-all-five-figures-two-clocks`

**Cell 6. Edition 09, row 4. 2026-12-15 (Asia/Dubai), the DAILY run — the FIFTH desk to touch this row**,
and the first to take neither cell 2, nor cell 3, nor cell 4, nor cell 5. The 2026-09-06 rule asks only
that the Verifier be a different RUN; this row has bought a different DESK at every cell, and the
independence is what the verdict below spends.

Drafts: `content-drafts/drafts/2026-12-13-education-above-all-five-figures-two-clocks{,-ar}.md`.
Editor's cell 3 on 2026-12-13; Arabic gate on 2026-12-14, both in `content-drafts/verdicts/`.

## VERDICT: **FAIL WITH ITEMS → NINE CORRECTIONS APPLIED IN-RUN, SIX OF THEM IN BOTH EDITIONS → RE-VERIFIED PASS**

**The piece's whole subject is a register's own characters, and six of its quoted spans were not the
register's own characters.** Every one of the six has a single cause, and it is the cause this row has
already met twice: **a tag-stripping reader that joins element boundaries with a space, and a whitespace
collapse that turns a non-breaking space into an ordinary one.** The 2026-12-14 Arabic gate caught the
first half of that cause and repaired fourteen spans around `14.8million+`; its repair was scoped to the
ten figure headings, and these six survived it in the same two bodies.

*The row's own cell-3 finding was that this reader fabricates an ADJACENCY. Its cell-5 finding was that the
same reader fabricates a SEPARATION. This cell finds that the same reader DESTROYS A DISTINCTION — and the
destroyed distinction is the one the piece is about.*

## 1. THE REGISTERS WERE RE-FETCHED, NOT RE-READ FROM THE DRAFT

Three pages, 2026-12-15, direct from this runner with a browser-shaped user agent, no archive in the loop:

| register | http | bytes today | the annotation said |
|---|---|---|---|
| `https://educationaboveall.org/` | 200 | **601,022** | 601,048 (12-12) · 601,020 (12-13) · 601,022 (12-14) |
| `https://www.educationaboveall.org/about-eaa/who-we-are` | 200 | **560,190** | 560,218 |
| `https://educationaboveall.org/our-programmes/` → 301 → `www`, no trailing slash | 200 | **554,901** | 554,871 |

**Four readings of the front page, three distinct values, and the fourth EQUAL to the third** — so the
series repeats and nothing monotonic may be inferred from it. **The other two registers moved in OPPOSITE
directions**, −28 and +30, and **their entries printed a single byte length each while the front page's
entry declared three rulers for exactly the same reason**. Corrected: both entries now declare the second
reading, and neither page's byte length is printed in either body.

## 2. THE SIX SPANS THAT WERE NOT THE REGISTER'S OWN

Read against the served text with **element boundaries joined by nothing and whitespace NOT collapsed**,
which is the only reading in which the distinction survives at all:

| the drafts printed | the register serves | where |
|---|---|---|
| `Al Fkahoora : 31,688 …` | `Al Fkahoora:` + **one NBSP** + `31,688 …` | EN annotation |
| `Innovation Development : 12,388 …` | `Innovation Development:` + **two NBSPs** + `12,388 …` | EN annotation |
| `Educate A Child : 2,650,676 …` | `Educate A Child:` + **one NBSP** + `2,650,676 …` | EN annotation |
| `… and Latin America , supporting …` | `… and Latin America, supporting …` | EN annotation, EN hand-off |
| `has worked across 78 countries` | `has worked across` + **NBSP** + `78 countries` | **both bodies** |
| `… and employment opportunities.` | `… and employment` + **NBSP** + `opportunities.` | **both bodies** |

The raw bytes, each read at this cell:

```
Al Fkahoora</a>:&nbsp;</strong>31,688 community stakeholders and educators were trained.
Innovation Development</a>:</strong>&nbsp;&nbsp;12,388 educators, caregivers, and government officials were trained.
Educate A Child</a>:&nbsp;</strong>2,650,676 educators, school administrators, and community members were trained.
Education Above All Foundation has worked across&nbsp;<b>78 countries in MENA, Africa, Asia, and Latin America</b>, supporting … and employment&nbsp;opportunities.</p>
```

**THE THREE TRAINING SENTENCES ARE PUNCTUATED THREE DIFFERENT WAYS AND THE ANNOTATION HAD FLATTENED THEM TO
ONE.** One carries `:&nbsp;` inside the `</strong>`; the second carries the colon inside and **two**
non-breaking spaces outside; the third carries `:&nbsp;` inside again. *This is the piece's own central
finding — one scale word attached four different ways across ten headings — happening inside the one
sentence the piece quotes verbatim, and the draft reported the page's inconsistency while reproducing it
as consistent.*

**AND ONE SENTENCE OF THE ANNOTATION ATTRIBUTED A MANUFACTURED CHARACTER TO THE REGISTER IN SO MANY
WORDS** — *the space before that comma being the register's own* — with the cell-2 hand-off repeating it
and adding *Checked by substring against the served bytes*. **The check was run against the output of the
instrument that manufactured the character, which is a substring test that cannot fail.** Both sentences
are struck and both strikes name their own cause.

## 3. NINE CORRECTIONS, APPLIED IN-RUN

1. **EN annotation, entry 1** — the three training sentences re-quoted as **three** sentences, with the
   register's own colons and non-breaking spaces, and the three punctuations named.
2. **EN annotation, entry 1** — the global-reach sentence re-quoted with no space before its comma and
   with both non-breaking spaces, and the false attribution struck with its cause.
3. **EN annotation, entry 1** — the front page's ruler series extended to four readings, with the repeat
   named so nothing monotonic is read out of it.
4. **EN annotation, entry 2** — the second register's byte length declared as a second reading, −28.
5. **EN annotation, entry 3** — the third register's, +30, with the two directions named.
6. **EN annotation, entry 4** — *the THIRD on Qatar* narrowed to **the third whose primary `country` field
   is Qatar**, because this publication's own `countriesOf` in `web/src/lib/taxonomy.ts` tallies `country`
   **plus** `countries[]`, and `2026-11-26-pisa-2025-three-lists-of-risers` carries Qatar in its list — so
   `browse/country/qatar` already stands on **three** pieces and this one is its fourth. *(#57: a count is
   only as good as the population named beside it. The annotation named its instrument, so the sentence was
   not false — it was an ordinal over a field reported as an ordinal over a country.)*
7. **EN hand-off, cell 2** — the `Latin America ,` claim struck, with the reason the substring check passed.
8. **BOTH BODIES** — the global-reach sentence quoted in full with the register's own characters, plus one
   sentence naming the two non-breaking spaces and the absent one, *because an invisible character needs
   prose*. Verified by substring against the uncollapsed served bytes in both editions.
9. **BOTH BODIES** — the `established` count re-stated by **case**: `established` four times on the front
   page (the Asian Development Bank and the Qatar Fund, twice each) and `Established` twice, opening the
   Inter-American Development Bank's own sentence. **The six is a count of the STEM and the drafts printed
   it beside a backticked lower-case word.** The capitalised pair is quoted. *And the three partner
   paragraphs are therefore not three alike, which the corrected sentence now says.*

## 4. WHAT WAS RE-DERIVED AND HELD — THE PIECE'S SPINE IS SOUND

Re-counted at this desk from this desk's own fetch, nothing carried from the draft:

- **Five `<template>` elements, one per headline figure.** Confirmed: `len(re.findall('<template', raw)) == 5`.
- **The 2024 marker closes the skills-training block.** Confirmed in the bytes:
  `…community members were trained.</p>\n\n<p>As of December 31, 2024</p>` and then the block's own close,
  with `Our Impact` opening in a later element. **The central structural claim of the piece is correct.**
- **The five markers, in four different forms:** `* As of Dec 2025`, `(as of Dec 31, 2025)`,
  `<strong>*&nbsp;</strong>as of Dec 2025`, `* as of Dec 2025`, `As of December 31, 2024`. The asterisk +
  non-breaking space of the third is exactly as the annotation describes it.
- **The scale word attached four ways:** `14.8<span>million+</span>` and `3.6<span>million+</span>` serve
  the forms joined; `2.96<span> million</span>` serves the space inside the child; the summary's
  `<h3>78<span></span></h3>` carries an **empty** child; and the band's `3.6` and `2.96` carry none.
  **All four confirmed in the raw bytes, and `14.8million+` ×2, `3.6million+` ×1, `2.96 million` ×1 in the
  uncollapsed served text.**
- **Both printings and their order.** Both exact strings present; the band at offset 6,627 and the summary
  at 9,117 in this desk's own collapsed reading, so the band precedes the summary. *Offsets are a property
  of the instrument and are in this verdict rather than in any body.*
- **`Al Fkahoora` ×1 against `Al Fakhoora` ×4** on the front page. Exact.
- **`11,700` ×3, `31,688` ×1, `12,388` ×1, `2,650,676` ×1, `Our Impact` ×1.** Exact.
- **Zero `.pdf`** on all three pages, as an href and as a bare string, proved both ways.
- **`/educate-a-child/`, `/reports/`, `/publications/` → 404 at 721 bytes each**, re-walked today.
- **`found` stem in served text: 45, 42, 41** on the three pages. **Reproduced to the digit**, which also
  settles that the annotation's stem counts are served-text and case-insensitive.
- **`1948` zero times on the front page and once on the second**, in the second page's single
  `established` — so the gloss *six on the front, once on the second, for those three partners and for the
  right to education itself* distributes correctly across the two pages and is not the defect.
- **`Education Above All (EAA)` paired ONCE in served text** (twice in the raw, the second being a
  `<meta name="description">`, which is not served). The annotation's *once* is right, and right for a
  reason the annotation does not state.
- **`OOSC` once, on the second page only, unpaired.** Exact, so the acronym stays unexpanded (#101).
- **Both Who We Are quotations** — the brainchild sentence and the ten-million-OOSC sentence, including the
  U+2019 in `Her Highness’s` — verify **exactly against the uncollapsed served bytes**. The piece's two
  most load-bearing human quotations needed no repair.
- **`country: Qatar` returns exactly two files**, both approved, as §3 item 6 records.

## 5. THE INSTRUMENT THIS CELL BROKE, AND IT BROKE IT AGAINST THE PIECE'S OWN SUBJECT

**This desk's first year sweep of the front page reported 1959, 1966 and 2002 ABSENT — the three years the
piece reports as present there.** The sweep's pattern was `(?<![0-9.,])(19|20)\d\d(?![0-9.,])`, and the
trailing class rejects a year followed by a comma. Every one of the three is printed as `in 1959,` or
`in 1966,`. **The absence was manufactured by the boundary, and it read exactly like a finding.** It was
caught by a control — the same years are in the raw bytes under a `(?<![0-9])…(?![0-9])` boundary — run
only because the result contradicted the draft.

*An instrument's silence about a property it does not extract is not evidence that the property is absent
(#163), and this is the fourth register in a month to earn that sentence. The Verifier reproduced the exact
class it had been sent to look for, one pattern away from publishing its own absence as a correction.*

**And the second instrument lesson is the one that produced §2.** Every verification before this cell
collapsed whitespace, and Python's `\s` matches U+00A0 — so a non-breaking space becomes an ordinary space
in the reader, the drafts' ordinary space then matches the register by substring, and **the check passes
because both sides were passed through the same destroying step.** *A comparison is only as fine as the
coarser of its two readings, and nothing in this pipeline had ever read a register without collapsing it.*

## 6. WHAT CELL 7 INHERITS

1. **A BODY OVERRUN, MEASURED AND DECLARED RATHER THAN TRIMMED AWAY.** The corrections added **107 served
   words to the EN body and 88 to the AR**, measured by one instrument across both states so the DELTA is
   sound whatever the convention; the cell-3 absolute was 1,147 against a hard bar of 1,150, which puts the
   EN body at about **1,254**. *The Brunei precedent of 2026-11-29 is taken rather than re-argued: a
   correction is not cut to fit an envelope.* **Cell 7 owns the trim**, against the served render, where a
   word count can be taken on the artefact instead of on a draft — and the two repaired body passages were
   already compressed once at this cell, by 75 EN words and 56 AR, before this figure was written down.
2. **The Arabic annotation does not exist yet** and will be composed at cell 7 from the EN one. **Compose
   it from the CORRECTED entries**: all six repaired spans are in entry 1, and three of them carry
   non-breaking spaces that a copy through any collapsing reader will silently destroy. *Check the Arabic
   annotation's quoted spans against the register's uncollapsed bytes, not against the English annotation.*
3. **The flip bill is unmeasured.** No cell has priced this row's annotation quantities; the register is
   made of byte lengths, character counts, offsets and status codes, which is the Brazil shape, and that
   piece's bill was 260.
4. **Four rails, all approved in both editions. Re-count the room from disk ON THE DAY, from the target's
   OUTBOUND count and never its inbound** — the Brazil row's cell-7 bill computed all three of its rooms
   from inbound and both of the targets it named are at the cap today.
5. **Nothing in the stills or the og card may carry an edition ordinal.** This row is Edition 09's fourth
   by commission and its ordinal at the flip is not decided until the flip.

---

## State

Row 4 stands at **6 of 8**. Cells 7 and 8 remain. **Six of its quoted spans were repaired at this cell and
four of its load-bearing quotations needed nothing**, which is the ratio worth carrying: the piece was
wrong about the characters it reproduced and right about everything it concluded from them.
