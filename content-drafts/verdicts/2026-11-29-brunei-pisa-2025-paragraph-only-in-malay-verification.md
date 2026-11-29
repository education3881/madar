# Verification verdict — `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay`

**Verifier · 2026-11-29 · cell 6 of 8 · RESULT: FAIL WITH ITEMS on the piece's third section, spine
repaired in-run and RE-VERIFIED PASS. Six corrections, two of them structural. All applied in-run.**

Scheduled the run after the pair verdict, per 2026-09-06. Drafter ≠ verifier holds: nothing in this piece
was written at this desk, and the morning content run that took it from cell 1 to cell 5 is a different
desk from this one.

**The headline, because it is the whole verdict and it is not a number:** this piece's most careful
passage is built on a limit that does not exist. It says Table I.2.9 marks statistical significance *by the
colour of the cell*, and that *a colour is not text*, and therefore that the one narrowing which could
reconcile the ministry's **four** with the chapter's **six** cannot be tested here. **The mark is in the
served bytes.** It is an inline `background-color` declaration on each table cell, the chapter carries it
in **eleven of its fourteen tables**, and the narrowing is not only testable but was run at this desk in
four minutes. It gives **five**, not four — so the register's figure is still unexplained, and it is now
unexplained *after* the obvious explanation was tested and ruled out, which is a stronger and more honest
sentence than the one the draft carried.

---

## 0. The second channel — five registers re-fetched, two reproduced to the byte, two did NOT, one did

Every register was re-fetched **from this runner, independently of the draft**, from a clean directory,
and compared against the byte counts and hashes the hand-off declares. #27 is satisfied by construction.

| Register | Declared | Re-fetched today | Result |
|---|---|---|---|
| **R1** ministry media statement, direct | 312,430 B · sha256 `dcb17f6d…f5e1` | **312,436 B** · `7e188fc6dc814960d144ca80329df43a864c97cf8644b9299f0657079f97d9d0` | **COUNT AND HASH BOTH FAIL TO REPRODUCE — see §5** |
| **R2** opening ceremony, direct | 316,521 B · sha256 `520f3e2f…53ab` | **316,521 B**, HTTP 200 | count reproduced |
| **R3** closing ceremony, direct | 333,472 B · sha256 `bbd1c35c…343e` | **333,464 B**, HTTP 200 | **COUNT FAILS TO REPRODUCE, by 8 bytes — see §5** |
| **R4** OECD Chapter 2, capture `20261104162528` | 2,426,000 B · sha256 `e5a429b0…6a5` | 2,426,000 B · `e5a429b011ff90e5676417dda3cf5358b2f72b940ee068fae3faa96a6f068a71` | **hash reproduced in full** |
| **R5** OECD launch press release, capture `20261115232402` | 1,468,371 B · sha256 `096bb651…66a5` | 1,468,371 B · `096bb651ddbda01432c64263718fced2b978a5be3ac26bf8b92766bb671166a5` | **hash reproduced in full** |

**Every word the piece quotes from R1, R2 and R3 reproduced exactly.** The two byte-count failures are
findings about the registers' hosting and not about the piece's reading of them, and they are written up as
correction 5 rather than as a fault in any sentence.

## 1. The spine, re-read at this desk from R1's own served text

R1's served text was extracted here (markup stripped, the method the piece itself declares) and the
structural claim — the whole piece — holds exactly:

- **The English half runs 3,162 characters.** The draft says *a little over three thousand characters*. ✓
- **In those 3,162 characters there is no `four`, no `2015`, and no word for a rise** — tested against
  *four · 2015 · increas · improv · rose · risen · rise · upward · markedly*, all absent. `trend` occurs
  once, in *studying trend comparisons across three cycles*, which is not a word for a rise, so the claim
  stands exactly as the draft words it. ✓
- **The Malay-only paragraph is verbatim**, both sentences, as quoted. ✓
- **Its position is exactly as described.** In the English, *…not statistically significant.* is followed
  **immediately** by the paragraph introducing computational problem solving. In the Malay, the means-and-
  decline paragraph is followed by the added paragraph and *then* by computational problem solving — and the
  added paragraph is **two sentences**, which is what the draft says sits between them. ✓
- **Every other claim appears in both halves**: the sample, the two ministries, the three means, the ranks,
  the 496, the engagement finding, the third participation and the Wawasan Brunei 2035 passage. ✓ And the
  file reference `KPE/CCD/K1:2/PR/2026/146 (NWM)` is in the Malay and not in the English, as stated. ✓

## 2. The eight numeric axes — every chapter figure re-derived by this desk's own parser

All fourteen numbered tables were parsed from the re-fetched capture here, not read off the draft.

- **I.2.9 parses to 72 entries** over 24 rows in three column blocks. ✓ the figure the recon declared.
- **Brunei Darussalam: +13 science, +27 reading, +8 mathematics.** ✓ And the reading figure is the largest
  of Brunei's own three, which is what the draft claims. ✓
- **The six systems positive in all three re-derived independently, with all eighteen figures:** Cambodia
  (72 / 36 / 57), Türkiye (62 / 34 / 35), the Philippines (22 / 38 / 25), Qatar (19 / 18 / 12), Chinese
  Taipei (14 / 14 / 9), Brunei Darussalam (13 / 27 / 8). **Six, and exactly these six.** ✓ Brazil's
  7 / 0 / −2 is the nearest miss and fails on two counts.
- **I.2.6 Brunei: −6 science, −4 reading, −7 mathematics.** ✓ (`OECD average-35` row: −3 / −14 / −9.)
- **I.2.3 Brunei: science 439, subscales 437 / 442 / 432.** ✓
- **I.2.4 Brunei: 496**, and **I.2.4 carries no OECD-average row** — confirmed by parsing it in full. ✓
  The draft is right about the table and wrong about the chapter; see correction 2.
- **Ranks:** the chapter prints none, and the draft writes none as its own. ✓ Axis clean.

## 3. The non-numeric axes

| Axis | Result |
|---|---|
| noun (#45) | clean. *Permanent Secretary (Core Education)* is R3's own words; *Acting Minister of Education* is R2's |
| quotation (#46) | clean. Eight EN spans and one Malay span checked against the re-fetched bytes, all verbatim after Unicode punctuation is folded to ASCII, which this corpus declares |
| clock (#46) | clean, and it is the piece's subject. I.2.6 is labelled three-year and I.2.9 ten-year fitted at every figure |
| description-date (#47) | **ONE DEFECT — correction 3.** The closing ceremony's date |
| tense (#117) | clean. *the follow-up session on 12 November **was to include*** correctly converts R3's *will be held*, written 11 November about a date that has since arrived, into an attributed past-future |
| attribution verb | clean. *the OECD reported* sits inside the ministry's own quotation marks; nothing is attributed to either named official, and R2 and R3 record neither of them saying anything about the 2025 figures, which the piece states |
| acronym (#101) | clean. PISA and OECD are both expanded by R1 in its own words; no other acronym is expanded in either body |
| named humans (#86 / #134) | **2 of 2 confirmed at this desk.** Feminine off R2's own pronoun — *in her capacity as the PISA Governing Board Member for Brunei Darussalam*, verbatim. Masculine off printed morphology — `bin`, with `Awang`. **And R2's own Malay edition drops `Awang`** (*Dr. Haji Norarfan bin Haji Zainal*), so the piece prints the English edition's form of the name; that is a choice between two first-party renderings and is correct as made |
| delegation list | clean, and it is reproduced exactly: eight consortium members, three observers, three invited East Asian delegations, in R2's own order |

## 4. Schema, rails and flag state

- **`related:` has six slugs, at the proven cap of 6.** All six resolve in both editions. **Five are
  `approved: true`; `2026-11-28-mongolia-pisa-2025-second-cycle` is `approved: false`**, so **this piece
  cannot flip before Mongolia does** and the board's recorded order — Uruguay 11-30, Mongolia 12-01, this
  piece 12-02 — is confirmed on disk rather than assumed.
- **Caps measured here from the composed strings:** EN title **39/100**, EN dek **184/200**, AR title
  **33/100**, AR dek **137/200**. All four inside cap.
- **But the EN hand-off carries no `dek: NNN/200 · title: NN/100` line at all** — correction 6. The AR
  hand-off carries one. An unmeasured cap is an open item exactly like an untraced figure (2026-07-27).
- **The corpus count the piece cites is right.** `qa_pair_frontmatter` prints **7** declared asymmetries
  and the body says seven. The gate's own correction at cell 5 holds.

---

# The six corrections

## 1. STRUCTURAL — the colour limit is false, and the narrowing gives FIVE

**What the draft says:** *Table I.2.9 marks significance by the colour of the cell, and a colour is not
text. We can read every number in that table and not one of the marks that would tell us which of the six
the OECD considers solid.* And then: *Madār has now stated that limit twice, both times to stop itself
making a claim … This is the first time the same missing byte has stopped us checking somebody else's.*

**What the register actually serves.** Each cell of I.2.9 is a `<td>` carrying an inline style, and the
mark is in that style:

```
<td style="text-align:center;background-color:#DAE9F8;"><p style="text-align: center;">72</p></td>
<td style="text-align:center;"><p style="text-align: center;">4</p></td>
<td style="text-align:center;background-color:#D9D9D9;"><p style="text-align: center;">-20</p></td>
```

**The legend's key is an image** — the three swatches beside *Positive change · Non-significant change ·
Negative change* are `image2.png`, `image3.png` and `image4.png` — so the *mapping* is not in text. **The
mapping does not need to be read, because the data forces it**, and that is what makes this a measurement
rather than an inference. Over all 216 cells of I.2.9:

| Cell style | cells | of which > 0 | = 0 | < 0 |
|---|---|---|---|---|
| `#DAE9F8` | 33 | **33** | 0 | 0 |
| `#D9D9D9` | 133 | 0 | 0 | **133** |
| no background | 50 | 17 | 3 | 30 |

**Not one exception in either direction.** `#DAE9F8` is *Positive change*, `#D9D9D9` is *Negative change*,
and the uncoloured cells are the mixed-sign bucket, which is *Non-significant change* — the only
assignment consistent with 216 cells and with a three-entry legend in that order.

**So the narrowing the draft says it cannot test, tested:**

| System | science | reading | mathematics | all three significant |
|---|---|---|---|---|
| Cambodia | +72 sig | +36 sig | +57 sig | **yes** |
| Türkiye | +62 sig | +34 sig | +35 sig | **yes** |
| Philippines | +22 sig | +38 sig | +25 sig | **yes** |
| Qatar | +19 sig | +18 sig | +12 sig | **yes** |
| **Chinese Taipei** | +14 sig | +14 sig | **+9 not significant** | **no** |
| Brunei Darussalam | +13 sig | +27 sig | +8 sig | **yes** |

**Five, not four, and Brunei is one of the five.** Chinese Taipei is the one system that drops out, on a
mathematics trend of +9 the OECD does not call significant.

**And the colour is in eleven of the chapter's fourteen tables** — I.2.1, I.2.3, I.2.4, I.2.5, I.2.6,
I.2.8, I.2.9, I.2.10, I.2.11, I.2.12, I.2.13 all carry `background-color` cells; the three that do not
(I.2.2, I.2.7, I.2.14) are the three with no significance marking to carry.

**The repair, applied in both editions.** The section now reports six from the table, states that the mark
*is* in the served bytes and how the mapping was established, reports five after the narrowing, and says
plainly that the ministry's four is still not what the table gives — with the one obvious explanation now
**ruled out rather than untested**. The two sentences claiming the limit for Madār are **withdrawn in
both editions** and replaced by the correction in the open: this publication said twice that it could not
read that mark and was wrong both times.

**Why no desk caught it, which is the part worth keeping.** Four cells agreed because all four were reading
the chapter through a **table parser**. A parser that extracts cell *text* is blind to cell *attributes* by
construction, and nobody asked the document a question the parser was not already shaped to answer. The
claim *a colour is not text* was never a reading of these bytes; it was a reading of the parser's output.
**An instrument's silence about a property it does not extract is not evidence that the property is
absent** — which is #57's defect (silence reads as agreement) relocated from a count onto a byte.

## 2. STRUCTURAL — the OECD average of 500 is in the chapter, in its own prose

The EN hand-off says `OECD-average-500 resolved: NO, and the draft handles it by quoting the ministry` and
flags it as *the draft's one unresolved operand*. **It is resolved, by the chapter the piece already
cites**, which says in its body text:

> *"In computational problem solving, the average score among OECD countries is 500 score points
> (Table I.B1.2a.4)."*

The draft's statement about **Table I.2.4** is true — that table prints no OECD-average row, confirmed here
by parsing it in full. The error is the inference from the table to the chapter. **Both operands of the
ministry's sentence are now supported in the register**: 496 in I.2.4 and 500 in the chapter's prose, and
500 − 496 = 4.

**Same cause as correction 1, one register over:** both of this piece's *we cannot know* claims came from
**parsing tables and not reading the chapter**. Repaired in both editions, with the chapter's sentence
carried and attributed.

## 3. The closing ceremony was 11 November, not two days after the opening

**What the draft says, in both editions:** *She was Guest of Honour at the closing **two days later**.*
Arabic: *وكانت ضيفةَ الشرف في الختام بعد يومين.*

**What R3 says, in both of its own language editions:** `1448 | 11 November 2026` and `Hari Rabu | 1
Jamadilakhir 1448 | 11 November 2026`. And its first paragraph: *The ceremony marked the conclusion of the
**two-day** consortium.* The opening was 10 November. **The closing was the next day.** *Two days later*
resolves to 12 November, which is the date in the page's **URL path** (`/blog/2026/11/12/`) and the date of
the **follow-up session**, not of the closing ceremony.

**The brief warned about exactly this, in writing, at cell 1:** *"Note the page's own internal date reads
Wednesday 11 November while its URL path reads 11/12 — write the date the page's text gives and say the
path differs, or avoid the date. Do not silently pick one."* The draft did neither of the two things the
warning allowed and did the third thing it did not enumerate: it wrote a **relative** date, which carries
no date on its face and therefore reads past every reader checking for one. **A warning that enumerates the
safe forms does not cover the form it did not think of** — the 09-27 amendment's general shape, arriving on
a date instead of on a count.

Repaired in both editions to the register's own date, with the path difference disclosed. **Third
relative-date defect in this edition**, after *eleven days into this edition* and the 17 April capture
referent, both on the Mongolia piece five days ago.

## 4. `sources[]` DOES NOT EXIST IN EITHER EDITION, and the file says it does

The cell-4 note, at the top of the Arabic composition, reads: **"`sources[]` IS OWED AT THIS CELL AND IS
WRITTEN BELOW, in four entries, the same four URLs in the same order as the English — and the English
`sources[]` is composed here beside it, per the Editor's cell-4 instruction, because three consecutive
pieces reached cell 7 with no English `sources[]` at all."**

**There is no `sources[]` block anywhere in either draft file.** Grepped for `sources:`, `url:`,
`publisher:` and `title:` across both; the Arabic file has 248 lines and not one of them is a source entry.
The Mongolia pair, five days older, carries its `sources:` block at line 26 of the same kind of file.

**And the count in the sentence was already stale when it was written**: the same file's own `«…»` audit
concluded that there are **five** registers and not four, which is why R5 exists.

**This is the sharpest thing in the verdict.** The Editor wrote the instruction at cell 3 *with a number on
it* precisely because three pieces had reached cell 7 with no English sources — and the cell-4 note
**acknowledged the instruction in writing and did not execute it**. The Arabic gate at cell 5 then read the
file, corrected a count *inside* it (twelve asymmetries to seven) and did not notice that the apparatus the
file promises is absent. **A sentence asserting that a thing has been done reads, at the next gate, exactly
like the thing having been done.** #57 says a register's silence reads as agreement; this is the inverse and
it is worse, because an assertion of compliance actively recruits the next reader into the error.

**Repaired in-run: `sources[]` composed for both editions, five entries each, from the five registers
re-opened and re-read at this desk** — which is the one condition under which the apparatus should ever be
written (2026-09-13: a load-bearing annotation is composed with its register open). Per-language
self-citation is not in play; this piece cites no Madār page.

## 5. R1 and R3 do not reproduce their byte counts, and R1's declared sha256 cannot be reproduced at all

**Measured here.** R1 was fetched **four** times from this runner, from a clean directory, including once
with a different user agent: **312,436 bytes every time, one identical sha256 every time.** The hand-off
declares **312,430** and `dcb17f6d…f5e1`. R3 came back **333,464** against a declared **333,472**. R2
reproduced its declared count exactly.

**So the pattern is the opposite of `eec.mn`'s and reaches the same conclusion.** Mongolia's R1 returned
*identical bytes with different digests* — a per-response nonce, and the piece correctly declared no hash.
Brunei's registers return *stable bytes within a session and different counts between sessions*, which is
why the hand-off's reasoning — *fetched twice and byte-identical both times, no per-response nonce, so this
pair declares hashes for every register* — reads as sound and is not. **Repeatability inside one session is
not reproducibility across sessions, and only the second is what a declared hash promises a reader.**

**The cause is identifiable in the document rather than guessed at.** Each of these pages is a WordPress
post carrying, in its served HTML: a **server-rendered view counter** (`<span class="post-views-count
pvc-count">818</span>`, with `data-pvc-server-formatted="true"`), **four rotating WordPress AJAX nonces**,
and a **related-posts widget listing the ministry's three newest posts** — all three currently dated
28 November 2026. Every one of those is state outside the statement, and none of them touches a word this
piece quotes.

**Repaired in both editions:** the annotations for R1, R2 and R3 declare **no sha256 and say why**, give
the byte count as *the count at a named instant* with the reason it moves, and declare instead what is
actually reproducible — the statement's own text, which reproduced here in full. R4 and R5 keep their
hashes, having reproduced to the digit.

## 6. The EN hand-off has no cap line

The 2026-07-27 rule requires the drafter to paste `dek: NNN/200 · title: NN/100 (code points, tashkeel +1
each)` into the hand-off, and a hand-off missing it is returned unread. The Arabic composition carries one;
**the English draft carries none**. Measured here: **EN dek 184/200, EN title 39/100** — both inside cap, so
nothing shipped wrong, and the ruler was simply never applied on the English side. Added to the EN hand-off.

---

## Recorded and NOT repaired: a recon error that died at the draft

The recon says Brunei's `+27` is *"the second largest of the six systems that rise in all three."* It is the
**fourth** — the Philippines 38, Cambodia 36, Türkiye 34, then Brunei 27. **The draft does not carry it**: it
says *the largest of the three*, which is about Brunei's own three subjects and is correct. Recorded because
a recon error that reaches no draft is the system working, and because this one would have been a
superlative — #29's class, which this operation has paid for before.

## One thing this desk will not decide: the piece is now 146 words over its envelope

Re-measured from the files after the repairs: **EN body 1,946 words, AR body 1,602.** The brief's envelope
is 1,500 to 1,800, so the English is **146 words over**, and the overrun is this desk's — about 210 words
went into correcting a claim about what can be read, and about 100 came back out of the passage the
correction replaced.

**The Verifier does not trade a correction against an envelope, and does not trim an Editor's envelope
without the Editor.** Flagged in the hand-off for cell 7: either the overrun is taken or the Editor names
the cut. What this desk will say is that the section it lengthened is the section that was wrong, and the
cheapest 146 words to lose are not in it.

## Verdict

**FAIL WITH ITEMS at first reading, on the third section's central claim. All six corrections applied in
both editions in this run, the changed passages re-read against the re-fetched registers, and
RE-VERIFIED PASS.** Cell 6 is closed. **Cell 7 — hero still and og card — is next, and the flag may not
move before `2026-11-28-mongolia-pisa-2025-second-cycle` flips**, because that slug is in this piece's
`related:` and is still held.

## The forward question this desk could not answer

**Nothing this operation owns reads a table cell's attributes.** Every citation instrument we have compares
*text* against *text*: `qa_citation_identity` matches quoted spans, `qa_annotation_figures` counts digits,
`qa_claim_registers` asks an archive whether a snapshot exists. A register that carries meaning in a style
attribute, a `data-` attribute, a `class`, an image's `alt`, or a cell's position is, to all of them,
**silent** — and the Mongolia piece found the same thing from the other side when `eec.mn` served a whole
page inside ten percent-encoded `data-advanced-source` attributes. **Twice in five days, in one edition, a
register has said something load-bearing somewhere our readers do not look.** The question for the next
run is not whether to build a checker; it is **how many served claims in this corpus rest on a register
being silent, when what is true is that our extraction was.**
