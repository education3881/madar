# Verification verdict — `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter`

**Verifier · 2026-11-30 (daily run) · cell 6 of 8 · RESULT: FAIL WITH ITEMS ON THE CENTRAL CLAIM, spine
repaired in-run and RE-VERIFIED PASS. SEVEN corrections, all applied in-run, plus one restatement — and
two of the seven would have red a build or shipped a gendered verb two cells from here.**

*The restatement: the hedge was described as being "in the same statement" and it is the immediately NEXT
SENTENCE of the same quotation, which is stronger and is now what both editions say.*

Scheduled the run after the pair verdict, per 2026-09-06: cells 1 to 5 were all filled by the morning
content run and this is the next run. **Drafter ≠ verifier holds** — nothing in this piece was written at
this desk, and the three findings below were reached by re-deriving the chapter rather than by reading the
draft's reasoning.

## 0. The second channel — nine registers re-fetched, nine reproduced, three of them to the byte

Every register was re-fetched **from this runner, independently of the draft**. #27 is satisfied by
construction: the drafter's read at compose and this re-fetch are two independently routed channels.

| Register | Declared by the annotation | Re-fetched today | Result |
|---|---|---|---|
| OECD Chapter 2, capture `20261104162528` | 2,426,000 B · sha256 `e5a429b0…071` | 2,426,000 B · `e5a429b011ff90e5676417dda3cf5358b2f72b940ee068fae3faa96a6f068a71` | **reproduced in full, hash and bytes** |
| `naec.ge/post/list?sortField=dateCreated&isAscending=false` | 76,035 B · `38ff7a7534798cb014e11fa618ce54f1` | **76,035 B** · `38ff7a7534798cb014e11fa618ce54f168881f24da20a1ef0734a3077f916f4e` | **byte-identical; the declared string is the digest's first 32 characters** |
| `naec.ge/post/list?searchExpression=PISA 2022` | 56,535 B · `2a08c8da1946e9f32570d7861e8a0ff` | **56,535 B** · `2a08c8da1946e9f32570d7861e8a0ffa86c6aa7b39fd5b5f0b801d2a0f33ef8a` | **byte-identical; declared string is the first 31 characters** |
| `naec.ge/post/list?categoryId=523&…` | 1,283,420 B · `109a2712a06d1675251f8ba909986aa` | **1,283,420 B** · `109a2712a06d1675251f8ba909986aa69e28104a13d804db2d6cbec71762852e` | **byte-identical; declared string is the first 31 characters** |
| `mesy.gov.ge/en/siakhleebi/8087` | 185,556 B · `52797f25bbe6a0e78afef0ab06e61b1a` | 187,577 B · `36e9fbd098e97abdee0f89ffb9a562fe8fb1e707965dbdb7f2d23f349761065d` | **every quoted span reproduced; bytes moved (see correction 4)** |
| `mesy.gov.ge/ka/siakhleebi/8087` | 200,122 B · `d94a2ce3…4c9` | 202,326 B · `c9b61a7995e30987c8d2080a5c8466607e5db8e9055c113d4f86efa4f85adac2` | **every figure reproduced; bytes moved** |
| `naec.ge/post/getById/3087` | 126,339 B · `2ace4e74…a49` | 207,791 B · `0db312eca25a9471a9b8daf6cda1d04f27a519dd37ff623c12a53b02c0439a06` | **all seven figures reproduced; bytes moved by 64%** |
| `naec.ge/post/list?searchExpression=PISA 2025` | zero results | **79 B, `maxPages` 1, zero results** | reproduced |
| `naec.ge/post/list?searchExpression=2025` | maxPages 20 | **maxPages 20** | reproduced |

**Three of the nine reproduced to the byte AND to the declared hash prefix.** The three that moved are the
two ministry HTML pages and `getById/3087`, and the cause is visible in the bytes: all three carry a
newest-items sidebar, and `getById` returns the post **plus ten related posts**. A register that bundles
its own latest news has no stable byte count by construction. That is the register's property, not a
defect in this piece — and it is now stated in the annotation rather than left for a reader to discover
(#112's family: the identity token that survives is the quoted span, not the byte count).

## 1. The chapter re-derived — fourteen tables parsed by this desk's own parser

Written fresh at this desk against the re-fetched capture, reading **cell text and cell
`background-color` together**, which is the channel ruling #163 opened and which this verdict needed.

**Fourteen numbered tables, I.2.1 to I.2.14. Georgia appears in exactly TEN of them** — I.2.1, I.2.3,
I.2.4, I.2.6, I.2.8, I.2.9, I.2.10, I.2.11, I.2.12, I.2.13 — and is absent from I.2.2, I.2.5, I.2.7 and
I.2.14. The piece's "ten of the chapter's fourteen tables" is confirmed cell by cell.

| Claim in the piece | Independent reading | Verdict |
|---|---|---|
| I.2.6: Georgia **38 / 10 / 26**, the table's FIRST DATA ROW | row 1 of 26: `Georgia · 38 · 10 · 26` | ✓ |
| I.2.6 column order science, reading, mathematics | header `· Science · Reading · Mathematics` | ✓ |
| I.2.6 ranked by the change in science | first column group descending 38, 35, 32, 32, 26, 23, 23, 18, 17, 13 … 3 | ✓ |
| Cambodia 35/18/29 · Jordan 32/20/26 · Montenegro 32/13/5 · UAE 26/15/21 · Saudi Arabia 23/5/1 | rows 2 to 6, in that order, those figures | ✓ |
| I.2.6 OECD average-35 **−3 / −14 / −9** | `OECD average-35 · -3 · -14 · -9` | ✓ |
| I.2.1 Georgia **422**, and the eight systems not statistically different | `422 · Georgia · Serbia, Romania, Mongolia, Costa Rica, Moldova, Bulgaria, Kazakhstan, Malaysia` | ✓ exact, in that order |
| I.2.1 heads **597 / 560 / 541** for B-S-J-Z (China), Singapore, Macao (China) | rows 1 to 3 | ✓ |
| I.2.3 Georgia 422, subscales **421 / 423 / 413** | `Georgia · 422 · 421 · 423 · 413` | ✓ |
| I.2.3 OECD average science **482** | `OECD average · 482 · 482 · 481 · 480` | ✓ |
| I.2.4 Georgia **413**, not different from Jordan alone | `413 · Georgia · Jordan` | ✓ |
| I.2.8 **−19.6** low performers, **0.6** top | `Georgia · -19.6 · 0.6` | ✓ |
| I.2.9 **10 / −17 / 8** | `Georgia · 10 · -17 · 8` | ✓ |
| I.2.10 **55 / 29 / −27** | `Georgia · 55 · 29 · -27` | ✓ |
| I.2.12 girls **38**, boys **38**, gap **0** | `Georgia · 38 · 38 · 0`, third column group | ✓ |
| I.2.12 is the only Georgian row where two halves of one cohort carry the same figure | I.2.13's Georgian row reads −20.2 / −19.1 / 0.5 / 0.7; no other pair is equal | ✓ |
| "91" appears exactly once, as a bibliography page range | one standalone occurrence in 368,933 extracted characters: `pp. 91-105` in a Journal of European Social Policy entry | ✓ **of the string** — see correction 1 |
| B-S-J-Z (China) and Singapore "scored higher in science than students in all other countries/economies that participated in PISA 2025" | reproduced verbatim | ✓ |
| 83 days from 8 September to 30 November 2026 | 22 + 31 + 30 = 83 | ✓ |

## 2. CORRECTION 1 — THE CENTRAL CLAIM. Table I.2.1 has exactly NINETY-ONE data rows, and it is in rank order.

**This is the finding that reopened the spine, and the piece is better for it.**

The draft said: *"The chapter he was describing contains no ranking of countries, and no total number of
them"*, and *"The figure 91 appears exactly once in the whole chapter. It is a page range in the
bibliography."* Both sentences are **true of the string and false of the chapter.**

Re-derived from the capture:

- **Table I.2.1 holds exactly 91 data rows** — 91 countries and economies, each with a mean science score.
  There is **no average row and no total row among them**; the 91 are all participants.
- The table is in **strictly descending order of mean score**, 597 at the top down to 317 at the bottom.
  Checked as a sort, not by eye: the 91 values are monotonically non-increasing.
- **Georgia is the 58th of those 91 rows, at 422.**

So the minister's *"91 countries worldwide that took part in the study"* is **not an unsourced total. It
is the chapter's own population, countable in the chapter's own first table** — and this publication had
been about to print that the chapter contains no such number, on the evidence of a string search. That is
ruling #163 in its own words, one piece later: *an instrument's silence about a property it does not
extract is not evidence that the property is absent.* A string search cannot count rows.

And *"None of them ranks systems against each other by performance"* is **false as written**: I.2.1 and
I.2.4 both order systems by mean score. What the chapter does not do is **print an ordinal, name a first
place, or state a total in words** — which is a narrower and much more defensible claim, and the one the
piece now makes.

**Repair, applied in-run:** the opening movement now says what the chapter does and does not print; the
91 is credited to Table I.2.1's row count; Georgia's **58th of 91** is printed beside its first place in
I.2.6; and the bibliography sentence survives as a statement about the string, immediately beside the row
count, where it can no longer be read as a statement about the chapter. The dek was recut.

*Why it matters beyond this piece: the claim as drafted was the kind that gets a correction letter from the
institution it is about, and it would have deserved one.*

## 3. CORRECTION 2 — the chapter's "eight" is a SIGNIFICANCE-FILTERED count, and the chapter does not name them

The draft said Georgia *"is one of the eight systems the chapter names in prose as having improved in all
three subjects."* The chapter's sentence is: *"as shown in Table I.2.6, it is equally relevant to note
that eight countries and economies improved their performance in all three subjects."* **It counts them.
It does not name them.**

Re-derived from I.2.6, reading the colour channel:

- **Twelve** systems have all three figures positive: Georgia, Cambodia, Jordan, Montenegro, the UAE,
  Saudi Arabia, Thailand, Türkiye, the Philippines, Costa Rica, the Slovak Republic and El Salvador.
- **Exactly EIGHT have all three positive AND all three marked statistically significant**: Georgia,
  Cambodia, Jordan, Montenegro, the UAE, Thailand, Türkiye, the Philippines.
- The four that drop out — **Saudi Arabia, Costa Rica, the Slovak Republic and El Salvador** — are positive
  in all three and unmarked in reading and in mathematics.

The table's own note settles what the mark means: *"Statistically significant differences are shown in a
darker tone (see Annex A3)."* So **the chapter's eight is reproducible only through the colour**, and
Georgia is one of the eight because **all three of its changes are marked significant** — which is a
stronger statement than the draft made. Repaired to say so, with *counts* replacing *names*.

*This is the third piece of this edition to turn on the colour channel and the first to need it to
reproduce a number the chapter prints in prose. Four served bodies said that channel was unreadable until
2026-11-29.*

## 4. CORRECTION 3 — I.2.9's Georgian mathematics figure carries no mark

The two-clocks section rests on the signs in I.2.9 and concluded *"on their own tables both of them hold."*
Read with the colour:

| I.2.9, Georgia | Figure | Mark |
|---|---|---|
| Science | **10** | marked — statistically significant |
| Reading | **−17** | marked — statistically significant |
| Mathematics | **8** | **no mark** |

So on the ten-year trend the minister's *"best results of the past decade in mathematics and science"* has
one subject the chapter distinguishes from no change and one it does not. The piece's sentence was not
false — the figure is positive, and it is cited as read — but it was the strongest available reading of the
clause, written by a desk that could have asked the colour and did not. One clause added. **The decade
claim now travels with the mark, and the three-year claim travels with the fact that all three of
Georgia's I.2.6 changes ARE marked.**

## 5. CORRECTION 4 — four provenance strings labelled `sha256` are 31 and 32 characters long

`52797f25bbe6a0e78afef0ab06e61b1a` (32), `2a08c8da1946e9f32570d7861e8a0ff` (31),
`109a2712a06d1675251f8ba909986aa` (31) and `38ff7a7534798cb014e11fa618ce54f1` (32) are each labelled
`sha256` in `sources[]`. A sha256 digest is **64** hexadecimal characters. Three of the four were confirmed
at this desk to be **prefixes** of the correct digest; one register's bytes have since moved so its prefix
cannot be checked at all. **A truncated digest with no label saying it is truncated is indistinguishable
from a wrong one**, and 31 characters is not even a byte boundary. All four replaced with the full digest
read today, and the two volatile registers now say in the annotation that their byte count moves because
the page carries its own newest-items sidebar.

## 6. CORRECTION 5 — the archive window is a reading, not a property, and one of its dates had already moved

The annotation said the ministry's news archive pages 1 to 16 cover **13 May 2026 to 18 November 2026**.
Re-swept today, page by page: **336 items (21 a page over 16 pages), 14 May 2026 to 29 November 2026** —
the register published while the piece was being written, and the window slid. The load-bearing half is
unmoved and was re-derived independently: **exactly ONE item in those 336 mentions PISA**, item **8087**,
the Bratislava statement of 8 September 2026 (five string occurrences, all of them that one item).
Re-dated, and the sentence now says the window is the sixteen most recent pages **as read on 30 November**.

## 7. The negative, re-measured by a DIFFERENT method

The piece's second half is a negative — the national centre has not published on PISA 2025 — so the
instrument was re-proved rather than re-run. The draft paged `searchExpression=PISA` three times
(17.5 MB + 28.2 MB + 154 KB). This desk asked the same question in **one** request with the register's own
`pageSize=100` parameter: **45,871,150 bytes, `maxPages` 1, 24 results, 24 distinct ids**, newest item
**3087 of 2023-12-05**, oldest 1499 of 2016-11-25, and **nothing at all from 2024, 2025 or 2026**. Two
different pagings of one endpoint return the same 24 posts.

| Probe | Draft's reading | This desk | Verdict |
|---|---|---|---|
| index unfiltered | maxPages 252, newest 2026-11-27 | maxPages 252, newest **2026-11-27** (item 3769, exam-centre training for interns) | ✓ |
| `PISA 2025` | zero | **zero**, 79-byte body | ✓ |
| `PISA 2022` | six | **six**: 2023-12-05, 2022-05-31, 2022-03-31, 2021-12-30, 2021-03-19, 2016-11-25 | ✓ |
| `2025` | maxPages 20 | maxPages 20 | ✓ |
| `PISA` | 24 posts, 2016 to 2023, newest 2023-12-05 | **24**, 2016 to 2023, newest 2023-12-05 | ✓ |
| category 523 | maxPages 3; pilot 2021-03-19, training 2022-03-31, fieldwork 2022-05-31, results 2023-12-05 | all four dates exact | ✓ |

**And the category is quieter than the piece says, which is recorded and not used:** category 523's newest
post **of any kind** is the PISA 2022 results of 2023-12-05. The piece says the category traces the 2022
cycle and then records no stage of the 2025 one; the register's own international-studies desk has in fact
posted nothing whatsoever for three years. Left out of the body deliberately — it is a claim about a
category's whole editorial life, and this desk has read three pages of it, not 252.

## 8. The named humans, and the gender limit measured in the register's own bytes

| Claim | Independent reading |
|---|---|
| `Givi Mikanadze`, Minister of Education, Science and Youth of Georgia | present, five occurrences, post given verbatim once |
| `Tamar Memanishvili`, centre director | present; **newest post naming the director is 2026-10-26**, item 3751, exactly as claimed |
| `Ekaterine Machitidze`, deputy director | present with `ცენტრის დირექტორის მოადგილე` |
| the English edition carries no gendered pronoun | ` he `, ` his `, ` she `, ` her `, ` Mr ` → **0, 0, 0, 0, 0** in 5,527 extracted characters |
| the ministry's own front page links the centre | `mesy.gov.ge/ka` served 324,743 bytes today and carries `naec.ge` |

The three quoted English spans reproduce **verbatim, one occurrence each**. The claim and the hedge are
**consecutive sentences inside one quotation** that opens *"I would like to congratulate the whole of
society and the academic community on Georgia's achievements"* — so the hedge is not elsewhere in the
statement, it is the next sentence, and the piece now says so.

**Parity re-checked, because Brunei's finding gave this edition a reason to look:** the Georgian edition
carries the same `91`, the same `31`, Batumi and 2027. Both editions record `created_at`
**2026-09-08T02:07:06+04:00** and display **8 September 2026**. No asymmetry. Recorded as a negative.

## 9. NAEC post 3087 — the 2022 figures, all seven reproduced

`267` schools · `6,583` students · `98%` participation · `267` directors · `3,202` teachers · `6,252`
parents or guardians · `76%` of fifteen-year-olds in grade 10 · and
`განსხვავებით სხვა ქვეყნებისგან` — **every one present in today's bytes**, `dateCreated`
1701778500000 = **2023-12-05 12:15:00 UTC**, `dateUpdated` 2023-12-06. **One thing the register says that
the piece does not:** the 98% is given as *98% (95% coverage of 15-year-olds)*. The piece quotes the 98 and
the register's own comparison and does not use the bracket, which is accurate; noted so that a future piece
quoting the 98 knows the bracket is there.

## 10. CORRECTION 6 — the English frontmatter was NOT VALID YAML, and it would have red the build at cell 7

`sources[1]` carried `Georgia\'s Progress` inside a **double-quoted** YAML scalar. In a double-quoted
scalar `\'` is an undefined escape, and a YAML parser refuses the document — not the field, the whole
document. Confirmed at this desk: `yaml.safe_load` on the English frontmatter raises
`found unknown escape character "'"` at line 21, and the Arabic file is clean. **The pair is still in
`content-drafts/drafts/`, so no Astro build has parsed it yet; the first parse would have been cell 7, in a
run with no reason to suspect the frontmatter.** One character removed — the apostrophe needs no escape
inside double quotes — and both files now parse, five sources each, deks 199 and 180, titles 50 and 55.

*This is the dek-212 catch of this same piece, one cell later and from the other side: a constraint that is
invisible until a parser reads the file, caught by running the parser instead of reading the file. The cheap
general rule, and it costs one command: **a cell that edits frontmatter runs a YAML parse over both editions
before it closes.***

## 11. CORRECTION 7 — an implicit third-person subject is still a gendered verb

*And this verdict committed the English form of the same error while writing the paragraph below: its own
table read `newest post naming **her**` of the centre's director, which is a gender read off a name inside
the document whose job was to check that nobody did that. Repaired here, and recorded rather than quietly
overwritten — #86 binds the desk that enforces it.*

The Arabic composition's stated constraint is that **no verb and no pronoun is predicated of any of the
three people named**, because the register supplies no gendering token for any of them. The body opened its
third movement with `والفصلُ الذي كان يصفه` — *the chapter which [he] was describing* — whose subject is
unwritten and, being unwritten, is read as the masculine third person. The sweep that cleared this
composition looked for gendered **tokens** (`بوصفه`, `حضره`, pronouns) and an elided subject leaves no
token to find.

Repaired by naming the subject: `والفصلُ الذي يصفه البيانُ` — *the chapter the statement describes* — which
is the same device the rest of the composition already uses, applied to the one clause that had slipped it.

*The transferable rule is sharper than the repair: in Arabic, a verb with no written subject is not a
neutral construction, it is a masculine one. #86 and #134 cannot be satisfied by a token sweep alone;
they need every verb in the piece to have a NAMED subject.*

## 12. Residue

- The piece's extracted-character count is not comparable across desks: the 11-27 recon read 295,134
  characters of this chapter and this desk's extractor reads 368,933 from byte-identical input. Neither is
  wrong; they strip different furniture. **No piece should ever cite an extracted-character count as if it
  were a property of the document.**
- `qa_arabic_shaping` and `qa_arabic_joining` have still never been shown Georgian script in an Arabic
  body, and this verdict cannot show them either — the pair is in `content-drafts/drafts/` and a held piece
  is not built. **Cell 7 is the first moment either gate is asked**, and the expectation of silence is still
  not evidence of it.
- Georgia is still absent from `web/src/lib/i18n-geo.ts`, owed at cell 7.
- `region: Asia` stands, flagged for the 2026-12-06 weekly review as the brief says.

## Verdict

**FAIL WITH ITEMS on the central claim at first reading; six corrections applied in-run; RE-VERIFIED PASS
on the repaired pair.** The spine is now stronger than the one that failed: the chapter corroborates the
minister's 91 instead of lacking it, Georgia's first place is one of eight significance-filtered improvers
rather than one of twelve positive ones, and the piece prints the rank the minister's sentence invites —
**58th of 91** — beside the first place he claimed.

**Cell 7 next: hero still, og card, the Arabic display map, and the two Arabic render gates.**
