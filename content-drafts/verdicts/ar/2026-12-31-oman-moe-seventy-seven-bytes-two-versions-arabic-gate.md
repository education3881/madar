# Arabic Editor's gate — `2026-12-31-oman-moe-seventy-seven-bytes-two-versions`

**Cell 5. 2026-12-31 (Asia/Dubai), by the SECOND CONTENT RUN of the Dubai day.**
Edition 11, row 3. The row stood at 4 of 8 when this cell opened.

## VERDICT: FAIL WITH ITEMS — TWO REPAIRS APPLIED IN-RUN — THEN APPROVE

## THE INDEPENDENCE OF THIS CELL, STATED BEFORE ITS FINDINGS

**This run composed the Arabic at cell 4 and is gating it at cell 5.** That is precedented — the GCC row of
2026-12-02 ran cells 1 to 5 inside one run — and it is **this row's weakest reading**, which is said here in
writing rather than left to be inferred.

**What it buys is not nothing, and it is structural rather than editorial.** The 2026-09-06 rule fences cell
6 to a run that is none of cells 1 to 5's, so **whoever takes cell 5 is thereby excluded from cell 6**. Had
this cell been left open, the next run would have taken cell 5 and a fourth run would have taken cell 6 —
the same two desks, one run later. Taking it now **forces cell 6 to a third desk** and costs the row nothing
on the calendar, its flag being fenced to 2027-01-04 or later.

**Two runs are now excluded from cell 6**: the daily run that wrote cells 1 and 2, and this one, which wrote
3, 4 and 5. *The real independence this row gets is the Verifier's, and it is guaranteed.*

---

## ITEM 1 — THE MINISTRY IS CALLED A NAME ITS OWN REGISTER NEVER USES, AND ONLY THE ARABIC COULD SHOW IT

The Arabic edition called the subject **«وزارة التربية والتعليم»** — in the dek, in the body's opening
sentence, and in the titles of both Omani source entries, **four instances**.

**Measured on the register, not argued:**

| String | Served text | Raw markup |
|---|---|---|
| `التربية` — the word at all | **0** | **0** |
| `وزارة التعليم` | **3** | **15** |

**The register uses the word `التربية` zero times, served or raw.** It calls itself «وزارة التعليم», three
times in its served text and fifteen times in its markup, and its own `<title>` is that string — which **this
piece already quoted correctly two paragraphs below the sentence that got it wrong.**

**The English edition is not affected and that asymmetry is the record.** It says *Oman's Ministry of
Education* in the body and *Ministry of Education, Sultanate of Oman* in both annotations, all three
consistent with the register. **The drift is Arabic-only**, and it entered where this desk had a name of its
own to reach for: the fuller form is what an Arabic writer carries in their head for this ministry, and the
English writer had nothing to carry.

**And the counter-example is inside the same piece.** The Palestinian control is called
«وزارة التربية والتعليم العالي», and that name **is** served — twice, inside the 252 characters this piece
counts. *So one ministry in this piece is named from its register and the other was named from background
knowledge, and the only way to tell them apart was to ask the register.*

Repaired in all four places to the register's own name, with the Palestinian name left exactly as served.

*This is #101 and the GCC row's ninth parking condition at the same address: an institution's name is the
register's own wording, and a name this desk already knows is the one it will forget to check. It is also
the piece's own subject turned on the piece — a piece about what a register says about itself, calling that
register something it never says about itself.*

## ITEM 2 — A QUOTED REGISTER STRING BROKEN ACROSS A SOURCE LINE, IN ONE EDITION ONLY

The Arabic body carried `Product Name: FictionX` and `Version: 5.1` as **one inline code span split across a
line break**; the English carries the same span on one line. Markdown renders a newline inside a code span as
a space, so the published string would have been right — **but the operand of every instrument that reads
code spans would not.** Derived by pairing backticks in order across both editions: **26 inline spans each,
balanced in both, and exactly one span containing a newline, in the Arabic.**

Rewrapped so the register's string sits on one line. Re-run: **26 spans, balanced, zero wrapped**, and the
span now reads `Product Name: FictionX Version: 5.1` — the register's own string, in both editions, on one
line each.

*This desk's first sweep for it was wrong in the direction that manufactures findings: a pattern forbidding
newlines inside a span matched the GAP BETWEEN two adjacent spans and reported ten of them. The instrument
had to be fixed before the one real instance could be seen — #163's family, met at the gate that exists to
catch it.*

---

## WHAT WAS CHECKED AND HOLDS

**Every guillemet quotation against the served text of the page it claims — 10 of 10.** Seven on
`home.moe.gov.om` (`وزارة التعليم` ×3, `المحافظات التعليمية`, `الملحقيات الثقافية`,
`مرصد الذكاء الإصطناعي`, and the closing open-government licence line) and three on the Palestinian control
(`الرئيسية`, `من نحن`, `روابط مهمة` ×2, `قطاع التربية والتعليم`, `قطاع التعليم العالي`). **Zero unserved
spans.** *The Maldives row's cell-6 lesson — a quotation mark around text no register wrote — executed at
composition rather than discovered at verification.*

**Every numeral in the two bodies is the same numeral.** Extracted and set-differenced: the only difference
is a comma attached to `2026` in the English, and every spelled-out figure (seventy-seven, twelve,
twenty-four, twenty-seven, seventy-nine, five hundred and eighty-nine) is spelled out in both. **No figure
disagreement between the editions.**

**Every fence in the English is in the Arabic**, each composed rather than translated: no claim the address
was ever unreachable; nothing inferred about why the redirect is script rather than a `301` or `302`; the
zero stated three times as a property of the chain and not of the register; both readings reported with
their hours, no cause inferred and neither preferred; nothing said about which version is right, what changed,
whether two versions built the page, or about the vendor; the misspelling cited for one stated reason; and
the closing refusal to say what the owed test would find.

**Ruling 9 holds in both editions and in both channels.** No value of the nonce or the page-generation time
appears anywhere in either edition — checked by string, including this desk's own fourth reading. *This is
the item cell 3 missed in the English annotation and cell 4 found; the Arabic was composed clean of it from
the first keystroke.*

**Frontmatter agrees field for field** — date, country, region, level, themes, type, edition,
`contains_composites`, `related` **in the same order**, and `approved: false` — with the only asymmetry the
intended `arabicVersion` / `englishVersion` cross-link. Both editions parse.

**No mixed-script defect.** Zero Arabic presentation-form codepoints; the only Latin-adjacent-to-Arabic
instances are `CRLF،` and `HTML،`, an embedded Latin acronym followed by an Arabic comma, which is ordinary
Arabic typography and not a defect.

**Caps after five repairs: title 49/100, dek 183/200 code points. Body 1,153 words** against the English
1,508 — the gap being English-language apparatus the Arabic states more briefly, not a dropped claim, every
claim having been checked above.

## HAND-OFF TO CELL 6

**Cell 6 is fenced to a run that is none of cells 1 to 5's, and two runs are now excluded.** Three things
travel with it:

1. **The brief's ruling 1 is the standing risk.** `home.moe.gov.om` has now been read **four** times at two
   desks returning 121,943 / 6,492 against the commission's 118,994 / 6,417. If cell 6's own reading returns
   a **fifth** figure, the piece's *within minutes it does not move; across one day it moved* needs
   re-stating; if it returns 121,943 again, that sentence is stronger and nothing moves. **Either way the
   length stays unpublished.**
2. **The three kill conditions are re-executable and were last run at cell 3**: the 77 bytes and their
   checksum, `Version: 5.1` and `FictionX v5.0` at one occurrence each, and the Palestinian 252.
3. **Item 1 is a class, not an instance.** The Verifier should re-ask the naming question of **every**
   institution either edition names, against that institution's own register, rather than re-checking the
   four strings repaired here.

**State at the close of cell 5: 5 of 8.** Cells 6, 7 and 8 are open. Cell 7 must run **after** cell 6
(#183). The flag is fenced to **2027-01-04 or later**; this row is **not** part of the opening pair and
moves no registry row.
