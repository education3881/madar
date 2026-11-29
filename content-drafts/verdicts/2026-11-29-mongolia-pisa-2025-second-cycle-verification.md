# Verification verdict — `2026-11-28-mongolia-pisa-2025-second-cycle`

**Verifier · 2026-11-29 · cell 6 of 8 · RESULT: PASS WITH THREE CORRECTIONS, all applied in-run.**

Scheduled the run after the pair verdict, per 2026-09-06. Drafter ≠ verifier holds: nothing in this piece
was written at this desk.

## 0. The second channel — five registers re-fetched, five reproduced, and a sixth object tested

Every register was re-fetched **from this runner, independently of the draft**, and compared against the
byte counts and hashes the annotations declare. #27 is satisfied by construction: the drafter's read at
compose and this re-fetch are two independently routed channels, and an error would have to survive both.

| Register | Declared | Re-fetched today | Result |
|---|---|---|---|
| OECD Chapter 2, capture `20261104162528` | 2,426,000 B · sha256 `e5a429b0…6a5` | 2,426,000 B · `e5a429b011ff90e5676417dda3cf5358b2f72b940ee068fae3faa96a6f068a71` | **hash reproduced in full** |
| OECD full report, capture `20261114165129` | 1,614,913 B · sha256 `1c3018b4…41b` | 1,614,913 B · `1c3018b4d17e205b7e6331bdc91217546ac8ebdce5d68439ea38f5fd87264a1b` | **hash reproduced in full** |
| OECD press release, capture `20261115232402` | 1,468,371 B · sha256 `096bb651…6a5` | 1,468,371 B · `096bb651ddbda01432c64263718fced2b978a5be3ac26bf8b92766bb671166a5` | **hash reproduced in full** |
| `eec.mn` root, read DIRECT | 574,233 B | 574,233 B, HTTP 200, no archive in the loop | reproduced |
| `eec.mn/zakhirlin-mendchilgee`, capture `20260417030826` | 110,004 B | 110,004 B | reproduced |

**And the claim only the ARABIC annotation makes was tested, because an annotation in one edition is a
claim nobody else has checked.** It says the chapter was read in a second independent capture,
`20260910092914`, 2,422,806 bytes, *in which no figure and no phrase differs*. Fetched: **2,422,806 bytes**,
and all **fourteen** numbered tables parse **byte-identical** to the first capture's. The claim holds, and
it is the strongest provenance any piece in this edition has carried.

## 1. The eight numeric axes — every load-bearing figure traced, and every derived count re-derived

All fourteen tables were parsed from the re-fetched capture by this desk's own parser, not read off the
draft. **Mongolia appears in exactly nine of the fourteen** — I.2.1, I.2.3, I.2.4, I.2.6, I.2.8, I.2.10,
I.2.11, I.2.12, I.2.13 — which is the piece's own enumeration, confirmed cell by cell.

| Claim | Independent reading | Axis |
|---|---|---|
| I.2.6 Mongolia 12 / −4 / −6 score points | `['Mongolia','12','-4','-6']` | 6, 8 |
| I.2.6 OECD average-35 −3 / −14 / −9 | `['OECD average-35','-3','-14','-9']` | 1, 6 |
| I.2.6 holds 75 entries, 74 systems | 75 / 74 | 7 |
| 30 rose in science · 12 rose in all three · **13 rose in science with reading AND maths falling** | 30 · 12 · 13 | 7 |
| Mongolia's 12 the largest of the thirteen, Uruguay's 9 next | Mongolia 12, Uruguay 9, then Austria and Brazil at 6 | 6 |
| Three-way tie at 12 with the UK and El Salvador, **eleven systems above** | tie = UK, Mongolia, El Salvador; above = 11 | 6 |
| I.2.8 Mongolia −6.6 / 0.1 **percentage points** | `['Mongolia','-6.6','0.1']` | 8 — the unit |
| I.2.8 OECD average-35 rose 1.2 | `['OECD average-35','1.2','-0.3']` | 5 |
| I.2.10 holds 73 systems and a comparison row | 74 entries, 73 systems | 7 |
| narrowed in 49 · **34 with advantaged falling** · **15 with both rising** | 49 · 34 · 15, remainder **0** | 7 |
| Mongolia 19 / 8 / −11, and one of the fifteen | `['Mongolia','19','8','-11']`, in the both-rose set | 2, 7 |
| OECD average-35 row 5 / −8 / −13 and one of the thirty-four | confirmed, and it is | 1 |
| I.2.12 Mongolia 16 / 7 / −9; **boys' figure is 7** | `['Mongolia','16','7','-9']` | 8 |
| I.2.12 OECD row −2 / −3 / −1 *(Arabic annotation only)* | confirmed | 1 |
| I.2.1 mean 424, eight comparison systems; I.2.3 425/421/421 beside OECD 482; I.2.4 443; I.2.11 −11.4/−2.2/0.0/0.4; I.2.13 −8.7/−4.3/0.2/0.0 *(all annotation-only)* | every one confirmed | 6 |
| I.2.9 has **no** Mongolia row | confirmed; also none for Uzbekistan | 2 |
| `eec.mn`: policy /2014–2024/ section 7 · 2021 · September 2018 contract · 7,276 · 191 schools / 7,146 students · 1,331 science teachers · article 35.6 · timeline step 2026.09 | every one read in the decoded payload | 3, 4 |
| Saudi self-citation: reading **up five** on I.2.6, **down eighteen** on I.2.9 | `Saudi Arabia 23 **5** 1` and `Saudi Arabia 37 **-18** 25` | 6 |
| The release is dated **8 September 2026** | the page carries `8 September 2026` and `2026-09-08` | 3 |
| *"this publication printed it on 26 November"* | the opener prints both sentences, and `git log -S'approved: true'` returns **2026-11-26** for it | 3, G |

**The ten-year table's two conditions, which the whole middle of the piece rests on, were read from the
note itself:** *"at least two previous assessments among PISA 2015, PISA 2018 and PISA 2022"* and *"only
computed for countries with comparable data in at least three PISA assessments over the period
considered."* Mongolia has **one** previous and **two** in total. It fails both, as the piece says, and the
deduction's two operands are both quoted in the body — which is the right way to print a conclusion the
OECD does not state.

**Position axis, checked rather than assumed:** the ranking note the piece attributes to I.2.6 was located
at offset 109,763, which falls under I.2.6; the near-identical decennial ranking note at 152,825 falls
under I.2.9. The two were not confused.

## 2. Quotation — EN 15 of 15, AR 17 of 17, verbatim

Every quoted span in both editions was matched character-for-character against the re-fetched bytes.

**And this desk manufactured five false failures before the code was right, which is worth more than the
result.** The first two runs reported the five Mongolian spans as **FAIL** against a register whose byte
count had just reproduced exactly. Both were this desk's own decoding: the first did not percent-decode
the `data-advanced-source` payload, the second stripped `<script>` blocks before searching — *and the
payload IS inside a script block.* **The piece's own `sources[]` states the method in one sentence** —
take the attribute from the root, URL-decode, strip tags from the `html` field — **so the instruction that
would have prevented both was in the artefact under test, unread.** A bite wider than its target
manufactures the defect it was aimed at (ruling from the `qa_selector_coverage` build); here the bite was
*narrower* than its target and did the same thing. **Read the annotation's method before testing the
annotation's claim.**

## 3. The non-numeric rows — and all three findings are here

**Three findings. Not one of them is a number.** Every load-bearing figure and every derived count in
§1 was confirmed twice, by two independently routed channels; the defects are all in the words around
them, exactly as §0 of the guidebook predicts.

### Finding 1 — a dated claim that is wrong by eight days. Row C / row G. BOTH EDITIONS.

> *"Eleven days into this edition Uruguay's own executive report on its own results was fetched, hashed
> and reproduced to the byte."*

Edition 06 opened **26 November 2026**. Uruguay's report was fetched and hashed at its cell-6 verification
on **28 November** — the **third** day, two days after the edition opened. **Eleven is the LENGTH of this
edition's window** (26 November to 6 December), not a position inside it. The digits were right for a
different referent, which is #62's shape exactly.

**Repaired** in both editions to name the date instead of counting days: *"On 28 November, two days after
this edition opened, …"*. A derived day-count that no sentence needs is a liability with no upside.

### Finding 2 — a capture date reported as the register's own. Row G / #62. BOTH EDITIONS.

> *"The last time its register named the person at its head was 17 April 2026."*

**17 April 2026 is the timestamp of the newest archive CAPTURE of a page that is now 404.** It is the last
date on which this publication can **observe** the register naming him. It is not the last date the
register **did**: the page may have named him for months after that capture and before the rebuild
removed it. The CDX index was read in this run — **twenty-two captures, from 30 October 2020 to
`20260417030826`**, which confirms it is the newest and confirms nothing about what the live page said
afterwards.

**The piece's own annotation is CORRECT** — *"The newest capture of this page is the one used"* — and the
body makes the stronger claim. That is #47's corollary 4 recurring: *the annotation is written with the
register open and the body from memory of the annotation.* Third instance in this operation's record.

**Repaired** in both editions: *"The last capture in which its register names the person at its head is
dated 17 April 2026 — the newest of twenty-two…"*. The fence that follows it (*"Whether he still holds the
post is not something this publication can read anywhere"*) was already right and is untouched.

**AND THE DEFECT DID NOT START IN THE DRAFT. IT STARTED IN THE BRIEF, AS A LICENCE.** The Editor's cell-1
ruling 1 says in so many words: *"The piece may write that the centre's own register last named the person
at its head on 17 April 2026."* The drafter wrote what the brief permitted, the Editor passed at cell 3
what the Editor had licensed at cell 1, and the Arabic composed it faithfully at cell 4. **Four cells
agreed because the first one had already settled it, and a licence is the one thing in this gate that no
later cell re-opens.**

So this correction is not a drafter's slip: **it tightens a form of words the Editor explicitly
allowed.** That is within the Editor's own intent and not against it — ruling 1's whole purpose is that
*seven months and a site rebuild sit between the capture and today, and this operation has nothing that
closes that gap*, and the repaired sentence is the stricter reading of that, not a looser one. The licence
was right about the danger and wrong by one noun about where the danger sat: it guarded the **tense** of
the claim of office and left the **referent** of the date unguarded.

**The general form, for the brief that writes the next standing condition:** *a cell-1 licence is a claim,
and a claim is checked (#47 corollary 3). The one sentence in a brief that nobody re-reads is the sentence
granting permission, because every later cell reads it as settled rather than as asserted.*

### Finding 3 — our own sibling piece misreported, in the sentence that draws the contrast. Row A / axis 4. BOTH EDITIONS.

> *"…which is the same shape this publication found on Uzbekistan, where two tables stood empty because of
> what they asked of a subject. Here it is not the subject. It is the clock."*

**The Uzbekistan piece says the opposite about half of it.** Shipped on 2026-11-29, it attributes I.2.6's
absence to the subject gate and I.2.9's to the clock in so many words: *"A trend fitted across cycles needs
at least three of them, which a system with a short PISA record cannot supply. But I.2.6 is not short of
science. It is short of reading and mathematics."* So **Uzbekistan's I.2.9 absence had the SAME cause as
Mongolia's**, and the contrast this sentence draws is drawn against a misreading of its own sibling.

This is the Uruguay verdict's finding of 2026-11-28 recurring one piece later — *a stale citation of our
own Uzbekistan piece, and a title quoted in a body is the one claim in this corpus with no checker*. It is
now **a title and a finding**, two pieces running, and queue item 169 should be read as covering both.

**Repaired** in both editions, and the true version is the stronger one, because it names what actually
distinguishes Mongolia: *"…where these same two tables stood empty — I.2.6 because its note asks for all
three subjects at once, and I.2.9 for the very condition that empties it here. Mongolia has a row in I.2.6.
Against Mongolia only the clock closes the decade, and that is the whole of the difference."* Both operands
re-verified in this run: Mongolia **has** a row in I.2.6, Uzbekistan has **none**.

### Rows that returned clean

- **A Register.** Six registers, each used in one voice. The OECD chapter supplies every Mongolian figure;
  the press release supplies only the two OECD-average sentences and is never read for a Mongolian number;
  `eec.mn` supplies only what the centre says about itself. Nothing averaged across ranks.
- **D Description-date.** The 2014–2024 policy, the 2018 contract, the 2026.09 timeline step and the major
  domains of both cycles each carry the register's own vintage.
- **E Seam.** The percentage-point / score-point join is the one seam here and the piece states it in the
  sentence that crosses it: *"in percentage points — a different unit from everything above, and not
  comparable with a score point"*. This is the trap that cost the Uzbekistan spine a repair and it is fenced.
- **F Re-read scope.** All six registers re-opened, not only the two the findings touch.
- **H Forced determination.** **#86 does not engage and was not made to.** One named human, a role noun
  `захирал`, no gendered morpheme on the name, no Arabic determination. Hand-off line correct.

## 4. The standing checks

- **Guardrails (#19) — all eight parking conditions carried, in the prose.** No causal sentence joining the
  major domain to the science rise (the piece refuses in writing); no present-tense claim of office; no view
  attributed to the director; no citation below the register root except the two the brief licenses; the
  unit distinction stated; **no significance claim, with the colour limit stated once where the first change
  figure appears**; no ordinal for Mongolia; and *"Nothing here says the report does not exist."* The three
  register hedges are carried too — *more stable* kept beside the +7, *about* kept on the 20-point gap, and
  the stray comma in the register's own list quoted around rather than reproduced.
- **Schema caps.** EN dek **179**/200, title 23/100. AR dek **147**/200, title 21/100. Counted after the repairs.
- **Numeral parity.** EN and AR carry **identical distinct numeral sets, 51 and 51, no asymmetry either way**,
  re-counted after the repairs.
- **`related:` resolution.** Four slugs, all resolving. Three are approved; **`2026-11-28-uruguay-pisa-2025-own-account`
  is still held**, so this piece cannot flip before Uruguay does. That matches the Editor's cell-3 ruling and
  the board's order: Uruguay 2026-11-30, this piece 2026-12-01.
- **Still and og card on disk.** `stills/…svg` 3,543 B, `og/…png` 807 B.
- **Flag state (#18).** `approved: false` in **both** editions, before and after this verdict. No stale
  duplicate anywhere in the tree.

## 5. A note, not a correction — handed to the weekly review

Both editions' `sources[]` name the fifteen systems whose socio-economic gap narrowed with both columns
rising. The parse agrees on all fifteen with **one difference**: the register prints **`New Zealand*`** and
both annotations print `New Zealand`. **This is not scored as a defect**, because the list is rendered in
house prose — it takes English articles the table does not print (*the* United Arab Emirates, *the* Slovak
Republic) — so it is not a quotation and the mark is not owed.

**But the corpus now carries two treatments of the same register mark**, three days apart in one edition:
`2026-11-27-uzbekistan-pisa-2025-only-in-students` reproduces **`Albania*`** in a prose list of the same
kind and explains it as uninterpreted. Both are defensible; only one can be the house rule. Recorded here
rather than fixed, because a convention settled inside a verification verdict is a convention nobody
reviewed.

## 6. What cell 8 will cost — measured, not guessed

**Measured in this run by flipping both flags, running the gate, and reverting:** at this piece's flip,
`qa_annotation_figures` will red with **103 annotation quantities** owing provenance, every one of them
this piece's. That is **8.6× the twelve hand rows the Uzbekistan flip cost this morning**, and the cause is
visible in the register: three sha256 hashes, five byte counts, four capture timestamps, their minute and
second fields, two decode-method figures, a fifteen-name list with table coordinates, and the subscale means
that appear in no body.

**This is the Saudi flip's lesson arriving with a number on it:** the more rigorously a piece documents
where its figures came from, the more work it hands to the gate that checks figures. **The run that flips
this piece must budget for it and must not flip it in the last twenty minutes of an envelope.**

---

**PASS WITH THREE CORRECTIONS, all applied in-run. Cell 6 CLOSED. Cell 7 is filled and cell 8 is the only
cell left — but the flag does not move until Uruguay's does.**

The Arabic Editor's gate was re-run on the three changed passages and **APPROVED with three corrections**:
the year restored to `28 تشرين الثاني/نوفمبر 2026` because every other date in the piece carries one;
`آخر لقطة` → `أحدث لقطة`, since *آخر* reads as *the final one ever* and the claim is about the newest;
and three near-synonyms for *the same* inside two sentences (`عينُها`, `نفسُهما`, `عينِه`) reduced to one,
because the house voice does not do flourishes — the same correction this gate made on the Uzbekistan
composition on 2026-11-28.
