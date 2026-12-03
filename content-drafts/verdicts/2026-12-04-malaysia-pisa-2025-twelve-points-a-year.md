# Editor's five-test verdict — `2026-12-04-malaysia-pisa-2025-twelve-points-a-year`

**Editor · 2026-12-04 (morning content run) · cell 3 of 8 · RESULT: PASS, with SIX repairs applied in-run,
ONE overrun accepted with its reason, and TWO observations handed onward.**

**Declared first, because it bears on what this verdict is worth: this is the same run that drafted the
piece at cell 2.** Precedent allows it — the Lebanon row ran cells 1 through 5 in one run on 12-03 — and the
2026-09-06 rule binds **cell 6**, not this one. **What makes it worth running anyway is that it changed the
operand: cell 2 tested its quotations against a capture it already had on disk, and this cell RE-RESOLVED
all nine cited URLs from the network with a named client.** *A gate that re-runs the previous cell's test
adds nothing. All six repairs below come from the fetch, and not one of them was visible to the draft.*

---

## Test 1 — Sourcing reality. PASS, after six repairs

**All nine cited URLs were re-resolved. Nine of nine answer; eight at 200 and one at 302.** The OECD
chapter returned **279,017 bytes on the wire, identical to the figure the entry declares at its seventh
reading.** Every load-bearing quoted span was re-checked against the freshly fetched bytes rather than
against the capture on disk: **24 of 24 present, including all six of the chapter spans the piece's
arithmetic rests on.**

**Two tokens MISSED, and they are the same defect:**

| # | Repair | What it was | What it is |
|---|---|---|---|
| 1 | `sitemap.xml` status | *"it answers http 200 at 246,464 bytes"* | **302**, `location: https://www.moe.gov.my`, 334 bytes |
| 2 | report-card hit counter | `'Hits : 1286'` quoted as a register figure | a dated reading, **1,286 then 1,287**, dequoted |
| 3 | preliminary-report hit counter | `'Hits : 1247'` quoted | a dated reading, **1,247 then 1,248**, dequoted |
| 4 | decoded-length stability | *"the IDENTICAL 109,619 bytes DECODED both times — so this register varies in its digest and not in its decoded length"* | **withdrawn**; all seven pages shorter on the third reading |
| 5 | body, the sitemap sentence | *"answers with a page rather than a sitemap"* | *"does not answer with a sitemap: it answers with a redirect"* |
| 6 | body, the why-now | absent — see Test 3 | the chapter dated, and the month named |

**Repair 1 is the Georgia instrument misread in the other direction.** The Georgia piece of 2026-11-30
exists because a recorded *302 with no body* turned out to be a change of address. Here a 302 was reported
as **the 200 it leads to**, because the first reading followed the redirect and wrote down the destination's
status. **The correction strengthens the claim rather than weakening it:** the register does not serve a
sitemap that happens to look like a front page — it **declines** to serve a sitemap and redirects to its
apex, which is a deliberate configuration and a sharper fact than the one the draft had.

**Repairs 2 and 3 are the observer effect, and this publication has not met it before.** Both counters rose
by **exactly one** between the draft's reading and this cell's. *The increment is ours.* A hit counter is
the one figure a citation cannot quote: the act of verifying the quotation changes the quoted value, so the
token is stale on every future reading **by construction** and guaranteed never to match again.
`qa_citation_identity` would have carried two rows that could never go green, and no amount of care at the
drafting desk could have prevented it — only knowing the class can. Both are now dated readings in prose,
outside quotation marks, with the increment reported as the finding it is.

**Repair 4 is the one worth carrying out of this piece.** The entry declared the decoded length stable on
the strength of two fetches a minute apart. This cell re-read all seven pages hours later and **every one
was shorter — five of the seven by EXACTLY 1,533 bytes**:

```
topic page           109,619 → 108,086   −1,533
report-card wrapper  100,277 →  98,744   −1,533
preliminary wrapper  100,396 →  98,863   −1,533
announcements index  511,932 → 510,399   −1,533
front page           246,464 → 244,931   −1,533
press index          272,233 → 270,566   −1,667
minister page        101,295 →  99,664   −1,631
```

**A near-constant delta across seven unrelated documents is one shared template element, not seven content
changes.** So the decoded length of a page on this register is a property of its chrome at read time.
*Two readings a minute apart agreed, and the desk concluded the length was stable; a stability claim built
from two readings inside one minute is a claim about one minute.* This is the Cloudflare discipline of
2026-12-01 at one more remove: that lesson said measure the digest before declaring it, and this one says
**the sampling interval is part of the measurement.**

**And the control half is the reassuring half, which is why the repair costs the piece nothing.** Every
token count reproduced to the digit on the third reading: the press index still carries **zero** `PISA`,
`OECD` and `TIMSS` across its served text against controls of **exactly 279 and 105**; the announcements
index still **one** `PISA` and **three** `TIMSS` against **exactly 8 and 330**; both ministers still named
with both posts; the topic page still listing both PISA 2025 documents. **The counts this piece rests on are
stable and the byte lengths beside them are dated readings** — and the piece now says which is which.

**No citation is fabricated and none is stale.** Every institution is real and identifiable: the OECD, the
Kementerian Pendidikan Malaysia, and **Avvisati and Givord**, the two researchers the chapter credits its
twelve-point estimate to. **Test 1 passes.**

## Test 2 — Specificity. PASS, and the named human is not the one the draft thought

Place: Malaysia, named throughout, and **not relocatable by find-and-replace** — the twelve points is the
chapter's figure for **Brazil and Malaysia jointly**, and the −62 is Malaysia's alone and the steepest cell
in a table of seventy-two. Time: the 2015–2025 decade, the 2022–2025 three years, the vacancy dated
**4 October 2023**, the registers read **4 December 2026**, the chapter captured **4 November 2026**.
Institutional specificity down to **grade DG44** and the **Curriculum Development Division**.

**On the named human, this verdict declines the easy answer.** The draft names
**DATUK SERI FADHLINA BINTI SIDEK** as Menteri Pendidikan and **YB WONG KAH WOH** as her deputy, which
satisfies the Editor's **standing condition** — a named human with a post, from a reachable non-OECD
register, read direct — met the Mongolia and Kurdistan way, on the register and undated on the name. **But
the rubric asks for a named human whose presence is not DECORATIVE, and by that test the two ministers are
decorative here:** they appear in one closing paragraph, no view is attributed to either, and the piece
would lose no argument if they went.

**The non-decorative named humans in this piece are Avvisati and Givord.** The twelve points a year is
*their* estimate; the chapter says so in the sentence the piece quotes; and the division this piece
performs is a division by their number. **A piece whose spine is an arithmetic rests on whoever produced
the operand**, and naming them is what keeps the figure attributable rather than ambient. *The standing
condition and the rubric's clause are two different requirements and this piece satisfies them with two
different people — worth saying once, because four pieces of this edition have treated the standing
condition as if it discharged both.*

## Test 3 — The "why now". PASS, after repair 6

**This test FAILED on the draft as submitted and was repaired rather than returned.** The piece opened on
*"the OECD's performance chapter for PISA 2025"* and **never said the chapter was new, or when it
appeared.** A reader arriving in six months would have had no way to know why this was being shown to them
— which is the rubric's own definition of a permanent encyclopedia entry.

The repair anchors the why-now on a date **this desk can defend from the document it cites**: the capture is
dated **4 November 2026**, so the chapter was public by then; it was read here on **4 December 2026**; both
figures have been available to any reader for that month and have not been put beside each other.

**And the reason the repair is phrased that way is a gap in this publication's own corpus, found while
making it: no served piece of this publication has ever DATED the PISA 2025 launch.** Fourteen Edition 06
pieces say *the launch day* and not one gives its date. **This piece will not be the first to assert one it
has not read** — the capture date is a hard fact off the URL it cites, and it bounds the launch from above,
which is all the why-now needs. *Handed onward, not fixed here: a phrase fourteen pieces lean on is a
candidate for exactly the treatment #57 prescribes.*

## Test 4 — The dignity check. PASS

Would a senior Malaysian educator read this and find it accurate, fair and not condescending? **Yes, and
the draft's structure is why.** The piece is about **the OECD's reporting**, not about Malaysian schools: the
subject of every claim is a table, a note, or a register page. The fall is reported as what the chapter
prints, with the chapter's own regression method quoted. **Nothing in the piece explains, diagnoses or
laments the decline**, and no cause is proposed — which it could not responsibly do from two tables.

**The section that would have failed this test is the one that was written to pass it.** A piece reporting a
country's steepest-in-table decline and then noting that its ministry's press index never mentions PISA
would read as an accusation of evasion. It cannot, because the draft establishes the opposite first: the
ministry keeps a **named section** for these studies, has published its **own PISA 2025 report card** and a
**preliminary report** on this cycle, and **advertised a post to mentor the work**. *The absence is bounded
to one index and the sentence that states the zero states the bound in the same breath.*

**And the draft declines the one sentence that would have been unfair and easy.** It read the report card's
page, found a **151,047,121-byte PDF**, and says **it did not read it** — rather than implying the document
is unreadable, or quoting a figure it has not seen, or treating a hundred-and-fifty-megabyte file as
evidence of anything. *The question is left open rather than answered badly*, in the draft's own words.
**Rejected on sight, and absent here:** nothing sourced only from international institutions describing a
local reality — the piece reads the ministry direct, in Malay.

## Test 5 — Fit with the long arc. PASS, as ORIGINAL rather than curated

This is not a piece that could appear anywhere. **It is built from the OECD's own two figures and the
arithmetic the OECD declines to perform between them**, with the division labelled as this publication's
in the sentence that performs it, carrying all four of the twelve's qualifiers plus a fifth the draft adds
itself — *a decennial regression trend is not the same quantity as a cross-sectional yearly gain.* **That
fifth qualifier is the piece's strongest single sentence**, because it is the objection a hostile competent
reader would raise, raised by the piece before they can.

**It also does the thing this edition has been learning to do.** Where Mongolia's finding was an absence
the notes explain and the GCC three's was an absence across eleven tables, **this finding needs no absence
at all** — it is a presence the report keeps forty pages from another presence. And where Uruguay put the
OECD's account beside a country's own, this piece finds the country's own account **exists and cannot be
read from here**, and says so.

## What was NOT repaired, and why

**The length overrun is accepted.** The brief set 1,000–1,300 words and the body is **1,343**, over by 43.
**Every word of the overrun is repair 6**, the why-now Test 3 demanded. *The Brunei row of 2026-11-29 took
a 146-word overrun rather than cut a correction to fit an envelope, and the same call is made here for a
third of the cost: a soft editorial band is not a schema cap, and trimming verified substance to protect a
number would be the wrong trade.* The dek is **198 code points of the schema's hard 200**, counted again at
this cell, and **that** cap is not negotiable.

**The language-asymmetry question stays unanswered and unclaimed.** The draft makes **no** claim about it,
having measured two front pages and failed to locate the English counterpart of the research topic page.
*The Brunei row found a real asymmetry by comparing two renderings of ONE page; the GCC row fabricated one
from a paragraph count and withdrew it before drafting.* Handed to cell 6 as its second job.

## Schema and apparatus, checked at this cell

- **Dek 198 of 200 code points**, counted. Title 20 characters.
- **Six rails, all six resolved in BOTH editions and all six `approved: true`** — so the
  2026-11-29 binding holds and no rail points at a held piece or a 404.
- **Nine source entries**, every URL re-resolved today.
- `arabicVersion` set; `contains_composites: false`; `approved: false`; `edition: 6`.
- **Hero still and og card: NOT on disk, correctly** — that is cell 7.

## VERDICT: PASS

**Cell 4 next: the Arabic composition.** Owed to it, in priority order:

1. **The Arabic dek must be COUNTED, not estimated.** Two cells in two days have logged that field as
   examined without counting it, and the Lebanon row's Arabic dek stood at 204 of a hard 200.
2. **Check `web/src/lib/i18n-geo.ts` for `Malaysia` and `Asia` in Arabic before composing**, not at cell 8
   — the Iraq flip red `qa_ar_language` at cell 8 because nothing before it builds an Arabic page.
3. **Quote the Malay as Malay.** `Kajian Penandaarasan Antarabangsa`, `Kad Laporan PISA 2025` and the
   vacancy title are the register's own words and may not be rendered inside guillemets. *The GCC row lost
   four marks to exactly that — a desk rendering of an English table label dressed as a quotation.*
4. **Test the quotation EDGES and not only the words.** That test caught two defects in this draft's own
   fresh prose at cell 2, one of them the identical opening-edge class repaired in the Lebanon body the
   same run.

## Handed onward, not acted on here

1. **The sampling-interval lesson is instrument-shaped.** Every byte figure this publication declares is
   measured over whatever interval the reading run happened to use, and two fetches a minute apart cannot
   distinguish a stable document from a shared template. Weekly review's call.
2. **Fourteen Edition 06 pieces say *the launch day* and none dates it.** Derivable, unasserted, and
   exactly the shape #57 names.
