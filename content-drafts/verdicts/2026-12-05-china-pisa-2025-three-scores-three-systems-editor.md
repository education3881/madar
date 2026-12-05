# Editor's verdict — `2026-12-05-china-pisa-2025-three-scores-three-systems`

**PASS, with five repairs applied in-run and one standing note for the Verifier.**
Judged 2026-12-05 by the content run. Edition 07, row 3. Cell 3 of 8.

## Independence statement, stated first because it is weak on this row

This verdict was written by the same run that wrote the brief and the draft. **That is three of
this row's first three cells at one desk.** The 2026-09-06 rule binds the *Verifier* (cell 6) to a
different run and says nothing about cell 3, and four Edition 06 rows ran commission-to-Arabic-gate
in a single run — so this is permitted practice and it is still the thinnest kind of review a piece
can get.

What was done about it, rather than noted: **cell 3 was given a different instrument from cell 2.**
Cell 2 scraped the capture's markup with regular expressions. Cell 3 re-parsed the same capture with
an **event-driven HTML parser that walks the element tree** — a different extractor over the same
bytes. Both tables came back with identical row counts, identical first six rows, identical empty
cells and identical descending order.

**And the second extractor found a defect the first could not, because the defect was in a sentence
rather than in a figure.** That is the argument for this cell having an operand of its own even when
it cannot have a desk of its own. **It is also the only independence this piece will get before cell
6, and cell 6 should spend it on the central claim** — the Lebanon and Iraq rows both did, and both
found something.

## Test 1 — Sourcing reality. **PASS**, with one repair and one declared refusal.

Both cited URLs re-resolved by machine at verdict time:

| URL | Result |
|---|---|
| `www.oecd.org/…/student-performance-in-pisa-2025_23e075c2.html` | **http 403**, 5,405 bytes, no redirect |
| `http://en.moe.gov.cn/` | **http 200**, **21,241 bytes**, no redirect — byte-identical in size to this run's own capture |

**The 403 is not a stale citation and is not treated as one.** `www.oecd.org` has refused this runner
since 2026-11-27, the refusal was re-tested here and is unchanged, the **body says so in its own
prose**, and the annotation names the Internet Archive snapshot as the operand actually read. That is
the practice fifteen Edition 06 pieces were published under. A reader is told which bytes were read
and can fetch the same ones.

**The capture's identity was re-asserted here and not carried:** 2,426,000 bytes,
`sha256 e5a429b011ff90e56764`, 295,132 extracted characters. **Nine days, two desks, four fetches,
one digest.**

**REPAIR 1 (the axis repair, and the one that matters).** The draft carried a sentence the piece's
*own other table* falsifies:

> Two of the 85 cells in that column are empty, and they are the first row and the last — Macao at
> 572 and Kenya at 278. **Standing alone is what the top and the bottom of a ranking do.**

The second sentence is a generalisation about rankings asserted from one table. **Table I.2.1, which
the same piece reads four paragraphs later, disproves it**: its two empty significance cells are
ranks **one and two**, and its last row — Rwanda at 317 — is *paired*, its cell reading `Zambia`.

Deleted, not hedged. What replaced it is a measurement:

- **I.2.1 (science):** empty cells at ranks **1 and 2**; last row paired.
- **I.2.4 (computational problem solving):** empty cells at ranks **1 and 85**; last row unpaired.

*A sentence that generalises past its evidence is a Test 1 failure even when every figure in it is
right, because the axis it travels on — scope (#22) — is the thing that is wrong.*

**REPAIR 2, and it is a gift from Repair 1.** The contrast those two tables make is sharper than
anything the draft had, and it is now load-bearing in the body: **in science the chapter's own test
separates first from second** — 597 stands alone and 560 stands alone, each distinguishable from all
91 rows. **In computational problem solving it does not** — 572 stands alone, and 563, 560 and 557
are one group of three the test will not order. So the summary's *science* sentence describes a domain
where a top three is a top three, and its *computational problem solving* sentence describes a domain
where it is not — **and that is the sentence that got the names and the numbers the wrong way round.**

*The piece arrived with two findings and leaves with two findings and a relation between them.*

## Test 2 — Specificity. **PASS after repair.**

Place: China, and the chapter's own three China-labelled systems, unexpanded by the brief's rule.
Time: PISA 2025, the 2026-11-04 snapshot, both read-dates named.

**The named human was the weak point and it was a real one.** The draft named Huai Jinpeng once, in a
section headed *What is not here*, in a sentence whose work was to say that **nothing** is claimed
about his ministry. **That is close enough to decorative to fail this test on a stricter day.**

**REPAIR 3** makes his presence structural instead of courteous, and the material was already in the
annotation: **the chapter names no human being at all.** `Andreas`, `Schleicher`, `Cormann` and
`Director for Education` each occur **zero** times in 295,132 characters, and both hits for
`Secretary-General` are site navigation. So the document that scores a four-province subsample of
China — and gets three names and three numbers the wrong way round doing it — is signed by an
institution, while the ministry of the system being scored puts a named person at the top of three
portals in three languages. **One of those two registers can be asked who wrote the sentence.**

*The standing condition demanded a named human from a reachable non-OECD register. It is met, and
after this repair the human is doing argumentative work rather than satisfying a condition.*

## Test 3 — The "why now" test. **FAILED AS DRAFTED. Repaired.**

By paragraph two the reader knew what the piece had found and **not one word about why it is in front
of them today.** The draft read as a permanent note about a document.

**REPAIR 4** puts the why-now third, before the first finding:

> **Why read it now.** This publication has been reading this one document for nine days. It is the
> register underneath fifteen published pieces, re-fetched for this one and byte-identical every
> time. In nine days nobody here had read the chapter's summary of itself against the chapter's own
> rows — and a summary is the part of a long report most likely to be read alone, by a journalist on
> a deadline or a ministry's press office, by people who will never open Table I.2.4.

**This is the second consecutive China row to fail Test 3 as drafted and be repaired in-run** — the
penalty row failed it this morning with its why-now buried in a ninth section. *Two for two is no
longer a coincidence about two drafts; it is a property of pieces whose subject is a document.
A piece about a register has no event in it unless the writer puts one there, and the writer of a
document piece is the last person who notices, because nine days of reading IS their why-now and
they have stopped being able to see it.* **Recommend the next document-shaped brief require the
why-now at commissioning rather than leave it to this desk.**

## Test 4 — The dignity check. **PASS.**

No person is characterised. No system is called a failure or a success: the piece reports which score
the table attaches to which name, and where the table declines to separate them. **The edition's scope
rule is honoured** — nothing is said or implied about China's government, politics or party, and the
one national register is cited for a name and a post and explicitly for nothing else.

**The B-S-J-Z guard is in the body, in the fourth paragraph, not in a footnote**: the label is the
chapter's own name for a four-province subsample and **is not China**, with Macao and Hong Kong
separate systems in the same tables. A piece in an edition about China that silently let a
four-province subsample stand for the country would fail this test badly, and that is the single
most likely way this row could have gone wrong.

**No cause is asserted** for the mis-mapping — not a slip, not haste, not a late revision. Nothing
read here says why, and the body says that it says nothing.

## Test 5 — Fit with the long arc. **PASS, and strongly.**

Reading a register against itself, in served text, and publishing the control alongside the finding
is this publication's method stated in one piece. **It also carries a correction of this
publication's own research note of 2026-12-03 in the body rather than in an erratum** — the
seven-against-eight reading that dissolved when the next sentence was opened — which is the Brunei
precedent and is the right place for it.

**One addition beyond the five tests.** The draft's own first version quoted **one sentence from each
of the three summary paragraphs** and labelled two of them *the paragraph* and one *quoted whole*.
Every quoted sentence was exact; **all three labels were not.** Cell 2 caught it and widened the
quotations to the full paragraphs rather than narrowing the labels to the sentences — the right
direction, because it makes the stated boundary and the measured boundary the same object instead of
describing the gap between them. **This is the same defect this desk met six hours earlier on its own
Chinese span**, where a 5,811-character count was taken over a span whose title line sat outside the
chapter it named. *The class recurred inside one run, in a second language, on a second register,
caught both times only by measuring rather than re-reading.*

## Caps, checked at this desk per the standing instruction

- `dek` **198 / 200** code points. **Two code points of margin and that is a risk worth naming:** any
  Arabic-side or English-side touch of this field at cell 4 or cell 7 can overflow the schema, and
  the failure arrives at build time, not here.
- `title` **41 / 100** code points.
- Body **1,925 Latin tokens**, five sections, six blockquotes.
- `themes: [assessment, learning outcomes]` — both in `THEME_AR`. `China: 'الصين'` already in
  `COUNTRY_AR`, paid at the penalty row's cell 1 this morning. **No vocabulary entry is owed, so
  `qa_ar_language` cannot red at cell 8 for this row's chrome** — the defect the Iraq flip met.
- `countries:` deliberately unused, per the brief: six other systems are load-bearing but the piece's
  subject is one section of one chapter, and the field is for a piece whose *subject* is several
  systems.
- Five outbound rails, cap six.

## What cell 6 must not take on trust

1. **The mis-mapping itself.** Re-read the summary's third paragraph and Table I.2.4 from the capture
   without reading this verdict's table first. This is the piece's central claim and it has now been
   read twice by one desk.
2. **The ten.** The count is the piece's population. Its boundary is the heading above and the
   chapter's structural paragraph below, with a *second and different* structural statement above the
   heading. **The heading string occurs six times in the extracted text and four are the table of
   contents** — the self-check's own first draft located the section at the first match and returned
   a paragraph count of one. Re-derive the boundary, not just the number.
3. **The two-table significance contrast (Repair 2),** which is one run old and was produced by the
   instrument that also wrote the sentence relying on it.
4. **The claim that 612 and 535 have no counterpart among the fourteen tables.** Asserted here only
   as *neither value is a mean in either of the two tables read*. The other twelve tables were not
   read for it.
5. **`Rounding figures`.** The body says the six-member list's *all above 545* sits beside a printed
   545 and makes no claim about it, because the Reader's Guide was not opened. If cell 6 can open it,
   that sentence can be settled in either direction.
6. **The 403.** Re-test it. If `www.oecd.org` has started answering, the piece should say so.

## Verdict

**PASS.** Five repairs applied in-run; the draft advances to Arabic composition. The row stands at
**3 of 8**.

*Signed: the Editor, 2026-12-05.*
