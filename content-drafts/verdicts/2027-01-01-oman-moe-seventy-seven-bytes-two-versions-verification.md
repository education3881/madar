# Verification verdict — `2026-12-31-oman-moe-seventy-seven-bytes-two-versions`

**Cell 6 of 8. 2027-01-01 (Asia/Dubai), by the FIRST CONTENT RUN, the THIRD DESK on this row and a run
that took none of cells 1 to 5** — cells 1 and 2 the 12-31 daily run's, cells 3, 4 and 5 the 12-31 second
content run's, so **2026-09-06 is satisfied with the widest independence this row could have had**, which
is what taking cell 5 early bought.

## FAIL WITH ITEMS — THREE ITEMS, ALL THREE REPAIRED IN-RUN, THEN PASS FOR CELL 7

---

## 0. The thing that has to be said first: one of the two registers will not answer this desk

**`moe.gov.om` and `home.moe.gov.om` did not answer this runner at all today**, and the failure was
characterised rather than reported:

- **DNS resolves for both** — `moe.gov.om` → 185.255.204.34, `home.moe.gov.om` → 185.255.204.74. The zone
  answers and the names are live.
- **The TCP connection never opens.** Six attempts across the two hosts — two at 110 seconds and four at
  20 — every one returning `curl (28) Connection timed out`, `http_code=000`, **`time_connect=0.000000`**,
  zero bytes, on port 443 and on port 80 alike.
- **The control on the same chain in the same minutes WORKED.** `www.moe.edu.ps` answered **200** at
  **14,315 bytes** in 0.69 s, and `api.github.com` and this publication's own origin both answered 200 in
  under 0.1 s. So egress is not walled and the chain is not broken.

**That is exactly as far as the evidence goes, and no further. A socket that will not open is an
observation about this desk at this minute; it is not a 404, it is not a dead host, and it is NOT
evidence that the register is unreachable to a reader** — which is the piece's own binding ruling 4, and
that fence has just become load-bearing in a way the drafter could not have anticipated. Nothing in this
verdict says the Omani register is down.

**WHAT IT COSTS IS #27, AND THE VERDICT SAYS SO UNDER ITS OWN HEADING RATHER THAN LEAVING IT TO BE
INFERRED.** A clean verdict in this operation's sense means every load-bearing figure confirmed twice, by
**different routes** — the drafter's served-text read at compose, the Verifier's independently routed
re-fetch before the gate. **For the Omani figures the second route does not exist today**, so this
verdict cannot be the clean kind for them however well the prose reads. The three kill conditions were
executed at cells 2 and 3 on 2026-12-31 and are on the record there; **they cannot be re-executed here**,
and a run that quietly skipped them would have produced a verdict indistinguishable from this one.

**One of the piece's TWO controls survives at this desk and the other does not, and the argument stands
on the one.** The body argues that *a chain that reproduces two documents exactly and disagrees with
yesterday's reading of a third is telling you about the third document*. Control A, the 77-byte apex
returning an identical checksum twice, is unreachable today. **Control B, the Palestinian register, is
confirmed here to the byte AND to the checksum on a third reading, on a second day, at a third desk** —
a stronger confirmation than the piece claims for it. *The argument was built on two controls and is
carried today by one, which is worth knowing before somebody cites it as doubly controlled.*

---

## ITEM 1 — THE FIGURE THE EDITOR'S GATE STRUCK WAS THE RIGHT ONE, AND THE CAUSE IS THIS PIECE'S OWN MECHANISM

**The commission's 4,132 is correct. The 4,000 that replaced it on 2026-12-31 is the same count with every
CRLF pair collapsed to one character.** Measured here on an independently routed re-fetch:

| | parser, raw served bytes | text-mode, pairs collapsed | CRLF pairs |
|---|---|---|---|
| inline element 1 | **650** | 618 | **32** |
| inline element 2 | **3,482** | 3,382 | **100** |
| **total** | **4,132** | 4,000 | **132** |

650 − 32 = 618. 3,482 − 100 = 3,382. 4,132 − 132 = 4,000. **All three of the gate's figures are the
served counts minus the carriage returns, to the character**, and 132 characters is the whole of the
difference.

**AND THE CAUSE IS THE SENTENCE IN THIS PIECE'S OWN SECOND PARAGRAPH.** The body says of the 77 bytes:
*"The seventy-seven includes the carriage returns, which is why counting the characters a reader can see
does not get you back to the number."* The piece knows CRLF pairs are the gap between a byte count and a
character count — and its own Editor's gate then lost 132 of them in a different document on the same
afternoon and called the commission's true figure a miscount. *A publication can state a mechanism in its
lead and be caught by it in its own gate two cells later, because the mechanism was filed as a fact about
one document rather than as a property of the instrument.*

**THE GATE'S REASONING WAS RIGHT ABOUT WHAT IT RULED OUT AND WRONG ABOUT WHAT REMAINED.** It established
that the document does not move — and that is confirmed here and strengthened: **14,315 bytes and sha256
`987b84a8…` across three readings on two days at three desks.** So **#184 genuinely does not apply**, the
gate was right to say so, and the remaining cause it named — *a miscount in the commission* — was the
wrong one. The cause was the gate's own decoding.

***AND ITS SECOND INSTRUMENT AGREED WITH ITS FIRST BECAUSE BOTH READ THE SAME DECODING.*** The gate
recorded that it *re-derived with a second instrument, an HTML parser rather than a pattern, which
returns the same twelve elements and the same 4,000 characters.* **Both of my instruments agree too — an
HTML parser and a string search, twelve elements and 4,132 characters each — because both read the raw
bytes.** Two instruments differing in how they find the elements and agreeing in how they decode the
document are **one instrument with two front ends**, and the agreement between them is a measurement of
the front ends. *This is #27's two-channel rule read as a question about the channel rather than about
the count: two channels that share an operand are one channel, and the drafter≠verifier split buys
nothing if both desks decode the same way.* **Handed up as ruling-worthy; a content run files no
rulings.**

**REPAIRED IN BOTH EDITIONS, in the body and in the annotation.** The figures restored to 4,132 / 650 /
3,482 — the reading consistent with the operand this piece declares throughout, *the seventy-seven are
measured in binary* and *the `Mininstry` counts are taken case-sensitively on the served bytes* — with
the 4,000 reading **reported beside them rather than dropped**, its mechanism named, and the Arabic
**composed and not translated**. **The 2026-12-31 Editor's verdict is left as the dated record and NOT
edited** (the 2026-12-09 precedent: a corrected bill hides where the figure entered).

---

## ITEM 2 — A CLAIM OF ABSENCE FALSIFIED BY ITS OWN NEXT TWO SENTENCES, IN BOTH EDITIONS AND IN BOTH CHANNELS

The body opened a paragraph **"Its length is not printed in this piece, and that absence is the point
rather than a gap."** and then printed two lengths and two served-character counts in the next two
sentences. The annotation carried the same shape: **"NEITHER ITS LENGTH NOR ITS SERVED-CHARACTER COUNT IS
PUBLISHED AS A FIGURE IN THIS PIECE"**, followed immediately by 118,994 / 6,417 and 121,943 / 6,492.

**The brief's ruling 1 is what the piece is actually doing and it is a compound instruction**: no length
*may be published as a figure*, **and** *both readings are reported, with their hours, no cause inferred
and neither reading preferred*. The piece obeys the second half exactly. What it got wrong is the
sentence describing the first half: an unqualified claim of absence is false the moment two dated
readings appear, and the most hostile competent reader lands on it in the same breath.

**Repaired in all four places** — both bodies and both annotations — to *no single length is printed for
it; what is printed is two dated readings with neither preferred*. *The Uruguay flip's lesson, eight
weeks old and met again: a discipline that holds in the body and lapses in the annotation is the same
rule with one channel exempted by habit — except that here it lapsed in both, so the repair had to reach
four places and not two.*

---

## ITEM 3 — THE ARABIC CARRIED A TRUE FACT THE ENGLISH DID NOT

The Arabic body records a **fourth** reading of `home.moe.gov.om` returning the same two figures
(«ثمَّ رابعةً بالرقمَين أنفسِهما»); the English body stopped at three. The fourth reading is the Editor's
gate's, taken on 2026-12-31, and the English **annotation** mentions it only in the context of the
generation time returning a fourth distinct value. Both editions were true and the Arabic was more
complete.

**A reading count belongs to the piece and not to a language**, so the English body now carries it too.
*The usual direction of this class is the Arabic drifting from the English — the 12-31 Arabic gate found
a ministry's name doing exactly that one cell earlier. This is the same class with the signs reversed,
and it is the first instance on this row where the Arabic was the better edition.*

---

## 1. Figures traced — the eight axes

| figure | traced | axes worked |
|---|---|---|
| `moe.gov.om` **200, 77 bytes, same sha256 twice** | **CONFIRMED BY ARITHMETIC OVER THE PIECE'S OWN QUOTED BYTES, NOT BY RE-FETCH.** The body quotes the whole document, so the figure is re-derivable from the artefact: `<script>` 8 + CRLF 2 + the 56-byte assignment line + CRLF 2 + `</script>` 9 = **77, with no trailing newline.** Re-derived here by joining the fence's three lines with CRLF and measuring: **77 bytes exactly.** | 1 administration (the ministry's own apex, read direct, no archive and no summary in the path — declared in the annotation); 3 vintage (a 2026-12-31 reading, dated in the sentence); 8 type (*bytes measured in binary*, not characters — the axis this piece turns on) |
| the served-text **zero** for that document | **CONFIRMED BY DERIVATION.** The declared chain removes `script` with its contents, and the file's only element is a `script`. Re-implemented here exactly as declared and run against the quoted bytes: **zero.** | 7 condition (the zero is *a property of this chain applied to this document* and the body says so in this publication's own voice) |
| `home.moe.gov.om` **118,994 / 6,417** and **121,943 / 6,492** | **NOT RE-VERIFIABLE TODAY — the host does not answer this desk.** Both readings are dated, hour-stamped and neither preferred, per #184's own prescription. **Undischarged, and recorded as undischarged.** | 3 vintage and 6 position carried in the prose; the figures are a *pair* by construction, which is the whole reason they survive being unre-checkable |
| `Version: 5.1` **once**, `FictionX v5.0` **once** | **NOT RE-VERIFIABLE TODAY.** The piece does not quote the whole document, so there is no arithmetic route as there is for the 77. **Undischarged.** The occurrence counts are stated in the body, which ruling 6 requires because a disagreement claim rests on there being exactly one of each. | 8 type (two *statements of a version*, not two versions) |
| `www.moe.edu.ps` **200, 14,315 bytes** | **CONFIRMED, third desk, second day, to the byte AND sha256 `987b84a8d62e6e64d46460cbef09a405ec8302bd19bfbb84731232b168eb4c2c`.** | 1, 3, 8 |
| **twelve** `script` elements | **CONFIRMED TWICE BY TWO ROUTES**: HTML parser 12, string search 12. | 1 |
| **4,132** characters / **650** and **3,482** / **ten** empty | **CONFIRMED, AND IT IS ITEM 1.** Ten elements carry zero characters and every one of the ten carries a `src`. | 7 condition, 8 type — *characters of what, decoded how* |
| **252** served characters | **CONFIRMED to the character** under the declared chain, and the served text is printed in this verdict's own working notes. Unaffected by the CRLF question, because the chain collapses whitespace. | 7 |
| `Mininstry` **twice**, `Ministry` **once** | **CONFIRMED, case-sensitive, whole document**: 2 and 1. And the third count: **`Ministry` inside the 252 is ZERO** — the one correct spelling sits in `alt="Ministry of Education and Higher Education"` on the logo image, confirmed here. | 1 coverage (the operand is the whole document as served, stated as such), 7 |
| **six** nav items, **one printed twice**, **five** distinct | **CONFIRMED** from the served text: الرئيسية · من نحن · روابط مهمة · قطاع التربية والتعليم · قطاع التعليم العالي · روابط مهمة. | 7 |
| **79** and **589** characters, the two registers on this publication's own record | **CONFIRMED ON THE RECORD** — `abegs.org` at 79 in `CLAUDE.md`, `gcc-sg.org` at 589 in `_STANDING_LEDGER.md`. The cell-3 correction of the census ordinal holds: **589 is not under a hundred, so the class has two members and not three.** | 4 scope — the axis the census row itself got wrong |

---

## 2. The non-numeric rows

| row | finding |
|---|---|
| **A register** | Every figure is read in one voice — the document itself, fetched direct. No mirror, no archive, no reported speech, no averaging across ranks. Declared in each annotation. |
| **B quotation** | All inline quoted spans re-paired in order across both editions: **Arabic 12 guillemet spans and 63 backtick spans, balanced, and NOT ONE changed by this cell's repairs** (the one span containing a newline is the code fence, which is correct). The Palestinian copyright line is exact to the character including the space before the full stop. The served text of the control is reproduced in full above and every quoted fragment of it resolves. |
| **C clock** | No forward-looking date in either edition. |
| **D description-date** | Every reading is dated in the sentence that carries it, and the correction of this operation's own record is dated to **28 December 2026** in the body, in this publication's own voice, per ruling 3. |
| **E seam** | No figure crosses a join the owner made. |
| **F re-read scope** | **This is the row that caught item 1.** The Editor's gate re-opened the Palestinian register to settle one figure and settled it with the same decoding that produced the question. *The fact a re-read misses is the one that was never in dispute — here, what a "character" is.* |
| **G date referent** | The 2026-12-31 dates belong to the readings, not to anything the registers report, and are written as readings. |
| **H forced determination** | No named human in either edition, so nothing is forced. |
| **I asset prose** | **NOT APPLICABLE AT THIS CELL** — the hero still and the og card are cell 7's and neither exists yet, confirmed on disk. **Cell 7 owes the check in the cell that writes it**, per the precedent this edition's rows have been paying: every measurable claim in the `<desc>` and both `hero.alt` fields asserted against the drawing's own coordinates before the flag moves. |

---

## 3. Guardrail carriage — the brief's ten binding rulings, each checked in the prose

| # | carried |
|---|---|
| 1 | **Repaired, ITEM 2.** Both readings, both hours, the control beside them, no cause inferred, neither preferred — and now a sentence that says so without claiming an absence the paragraph falsifies. |
| 2 | **YES** — the 77 bytes quoted in full and verbatim, line endings not normalised, and the body states that the carriage returns are two of the seventy-seven. Re-derived here at 77. |
| 3 | **YES** — in the body, in this publication's own voice, dated, naming the cause (*our chain strips `script` with its contents*) and explicitly not blaming the register: *"The instrument was not broken and the register was not at fault."* |
| 4 | **YES**, and it is the ruling this verdict leans on hardest. *"No claim is made that this address was ever unreachable to a reader."* |
| 5 | **YES** — the body names 79 and 589, says the dereference test is owed, and says in terms that it says nothing about what the test would find. |
| 6 | **YES** — two strings in one document, one occurrence each stated, and no claim about which is right, what changed, whether two versions built the page, or the vendor. |
| 7 | **YES** — control framed as a control, the misspelling cited only as evidence that the 252 are a page, three counts all case-sensitive and all stated as such. |
| 8 | **YES** — nothing inferred about why the apex redirects in script rather than with a 301 or 302, and the body says so. |
| 9 | **YES** — nonce and generation time named as the cause of the 27 differing positions, neither printed as a value, in both channels (the cell-4 addendum having struck the generation time from the annotation). |
| 10 | **YES** — three hosts, read in served text. |

---

## 4. Schema, flags and rails

- title: EN **62**/100, AR **49**/100 code points
- dek: EN **190**/200, AR **183**/200 code points — both inside the cap after item 2's repair, which moved the body and not the dek
- `approved: false` in **both** editions, on disk, checked as part of this verdict (#18); **no stale duplicate carrying `approved: true` anywhere outside the build path**
- `related:` — three slugs, **identical and in the same order** in both editions, and **all three `approved: true` in both editions**, so the 2026-11-29 binding holds by construction and this row carries no ordering constraint
- every shared frontmatter field agrees field for field; both editions parse; the only asymmetry is the intended cross-link pair
- the hero still and og card **do not exist** — correct at cell 6

---

## 5. One instrument of this cell's own manufactured an alarm, and a direct check disproved it

A sweep over quoted spans reported that the English annotation had **lost** the Arabic navigation list in
my repair. It had not: the sweep paired apostrophes, and inserting prose containing `piece's` and
`gate's` re-paired every apostrophe downstream, so unchanged text read as deleted. Disproved in one
command — all six navigation strings and the `252 characters of served text` clause are present — and
confirmed by a character-level diff of the line, which shows insertions and replacements and **no
deletion**.

***That is the second consecutive cell on this row whose instrument manufactured findings before it found
one.*** The 12-31 Arabic gate's sweep for a quoted string broken across a source line matched the gap
between adjacent spans and produced ten false findings before the one true instance was visible. *An
instrument built to audit quotations by pairing delimiters cannot tell a delimiter from an apostrophe,
and the failure mode is not silence — it is confident, specific, plausible findings. Run the direct check
before believing your own sweep.*

---

## 6. Verdict

**FAIL WITH ITEMS — three items, all three repaired in-run in both editions — then PASS FOR CELL 7**, with
two things travelling with the row:

1. **The Omani figures are undischarged on #27's second channel** and the reason is a host that will not
   open a socket to this desk. **Cell 7 or cell 8 should retry both addresses and record the result
   either way.** The 77 bytes have an arithmetic second channel in the artefact itself; the two generator
   strings have none.
2. **Cell 7 owes row I in the cell that writes it** — every measurable claim in the `<desc>` and both
   `hero.alt` fields asserted against the drawing's own coordinates, before the flag.

The row stands at **6 of 8**. Cell 7 is open to any desk (2026-09-06 binds the verifier, not the
illustrator), and the flag may not move before **2027-01-04** at the earliest, this being an
`edition: 11` row and that edition's window opening on that day.
