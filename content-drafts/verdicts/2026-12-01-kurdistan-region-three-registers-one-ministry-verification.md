# Verification verdict — `2026-12-01-kurdistan-region-three-registers-one-ministry`

**Verifier · 2026-12-02 (evening content run) · cell 6 of 8 · RESULT: PASS WITH TWO CORRECTIONS, both
applied in both editions in-run, plus one addition to the provenance of both editions and the FIRST FLIP
COST THIS ROW HAS EVER HAD MEASURED.**

Scheduled the run after the pair verdict, per 2026-09-06: cell 5 was filled by the 2026-12-02 daily run and
this is the next run. **Drafter ≠ verifier holds.** Every claim below was reached by re-fetching the five
pages from this runner and counting the strings in the served bytes, never by reading the draft's reasoning.
This is the second cell-6 pass of this run; the Iraq row's was the first, and the two pieces share four
registers, so the re-fetches were made once and read twice — **which is a saving in requests and not in
judgment: the counts below were derived against this piece's own claims, independently of the other's.**

## 0. The second channel

All five URLs re-fetched direct from this runner at verification, no archive in the loop:

| URL | Declared | Re-fetched | Result |
|---|---|---|---|
| `gov.krd/moe/` (Kurdish) | 200, 52,434 B, 2,748 chars | **200, 52,434 B** | to the digit |
| `gov.krd/moe-ar/` (Arabic) | 200, 42,427 B, 1,679 chars | **200, 42,427 B**, 1,679 chars, text-sha256 `7608e8bf…17b0` | **to the digit, and the digest in full** |
| `gov.krd/moe-en/` (English) | 200, 43,825 B, 2,388 chars | **200, 43,825 B**, 2,388 chars, text-sha256 `458a70dc…f188` on five fetches | **to the digit** |
| `gov.krd/moe-en/publications/` | 200, 36,444 B, 1,429 chars | **200, 36,444 B** | to the digit |
| `gov.krd/english/search/?q=` ×4 | 200, 26,059 B each | **200, 26,059 B each**, 941 chars each | to the digit |

**The Cloudflare diagnosis in the annotation is confirmed and bounded.** Five fetches of the English page
returned 43,825 bytes every time and five different byte hashes; the whole difference is **246 bytes in
eleven runs**, every run inside the `__CF$cv$params` object, the challenge-platform ray id, or the
email-protection cipher, **and the length never moves**. So the decision to declare extracted text rather
than bytes was right, and the reason is now measured rather than named.

## 1. What reproduced — every claim in the piece except one

Counted in the extracted served text of each page:

**The nine dates, each present verbatim exactly once:**

| Tree | Dates as the page prints them |
|---|---|
| Kurdish | `10 نیسان 2026` · `22 کانونی یەکەم 2025` · `08 ئەیلوول 2025` |
| Arabic | `23 تشرين الأول 2022` · `18 تشرين الأول 2022` · `11 نيسان 2022` |
| English | `16 May 2022` **×3** |

**Nine items on three pages**, oldest 11 April 2022 and newest 10 April 2026 — and *a day short of four
years apart* is arithmetic rather than a figure of speech: 11 April 2022 to 11 April 2026 is four years, and
the newest item is dated the tenth. ✓ The English items' meetings reproduce too: `April 13, 2022` once and
`Tuesday 12th April 2022` twice. ✓

**All three mandate sentences are present verbatim, once each**, and the clause analysis holds against the
bytes: the first clause is common, *preparing a generation* and *at every stage of life* are in the Arabic
and the Kurdish and in neither case in the English, and *people of all backgrounds* and *social progress*
are in the English alone. ✓ **The piece's own limit on that paragraph is honoured and is the right one** —
this publication edits in English and in Arabic, and the Kurdish reading is declared as one desk's rather
than as a second channel's (#86's family).

**The naming reproduces, and the negative was tested in the strong direction.** The English page says
`Alan` **three** times, once as *"Kurdistan Regional Government Education Minister Alan Hama-Saeed Salih"*
and once as *"Alan Hama Saeed Salih, Minister of Education"* — the patronymic hyphenated in one place and
bare in the other, on one page. ✓ The Arabic page carries `وزير التربية` **twice** and the Kurdish
`وەزیری پەروەردە` **twice**, both the office. **And rather than infer the absence of the name from the
presence of the office, this cell searched for the name itself**, in Latin and in three plausible Arabic and
Kurdish renderings: **zero occurrences on either page.** ✓ The Kurdish page does name a human,
`مامۆستا ئامەد`, once. ✓ *The piece's refusal of the present tense is right and is now doubly grounded: the
only register that prints the name is the one whose newest item is dated 16 May 2022.*

**The Kurdish menu holds all seven things the piece lists** — `بڵاوکراوەکان`, `یاساکان`, `بڕیار`,
`فەرمانی وەزاری`, `ڕێنماییەکان`, `راپۆرت`, `گۆڤاری پەروەردە و فێرکردن` — alongside the online training
academy and the 2021–2022 preliminary examination results. ✓ **The English Publications page answers at
36,444 bytes and lists `Tenders` and `Poster` under its own heading and nothing else.** ✓

**The orthographic inconsistencies reproduce, including the one inside a `<title>`.** On the Arabic page
`حكومة إقليم كوردستان` appears **four** times and `حكومة اقليم كوردستان` **twice**, and the page's own
`<title>` is `حكومة اقليم كوردستان | وزارة التربية` — the alif without its hamza, exactly where the piece
says it is. ✓ On the Kurdish page `حکومەتی هەرێمی کوردستان` appears **three** times with U+06A9 KEHEH and
`حکومەتی هەرێمی كوردستان` **once** with U+0643 KAF. ✓ *Three pages, three inconsistencies, each internal to
one page, every one counted in the served bytes.*

**The search endpoint is proved useless at a second desk**: four queries, four identical 26,059-byte
responses, 941 extracted characters each, `"No results match your search."` once in each. **The piece makes
no claim that the register is silent about anything, and that restraint is what the instrument's failure
licenses.** ✓

## 2. Correction 1 — *a few hundred milliseconds* is a range, not a figure

**The opening read: *"All three answer a request from a cloud machine in a few hundred milliseconds."* Four
readings of each page at this verification give a sixfold spread.**

| Reading | `moe/` | `moe-ar/` | `moe-en/` |
|---|---|---|---|
| 1 | **1.257 s** | 0.230 s | 0.370 s |
| 2 | 1.013 s | 0.214 s | 0.803 s |
| 3 | 0.516 s | 0.208 s | 0.206 s |
| 4 | 0.219 s | 0.201 s | 0.201 s |

**0.20 s to 1.26 s.** The sentence is true of the warm case and false of the cold one, and the Kurdish page
— the one the piece's whole argument says is the live tree — is the slowest on every reading.

*A latency is a property of a moment, and a body sentence that states one as a flat fact will be wrong for
some reader within the hour.* The load-bearing claim is that all three answer **directly, every time asked**,
which is true on every fetch this publication has made, and that is what both editions now say. **The
measurement moved to the annotation with its spread**, where a range belongs. The clause *they carry the
same logo* was also narrowed to *the same logo file*, because what was verified is asset identity —
`/media/1099/govkrdlogobig.svg`, referenced by all three pages — and not an appearance.

## 3. The addition — `gov.krd` answers a NAMED client and refuses an UNNAMED one

**Not a repair; nothing claimed otherwise. It is recorded first in this piece's annotation because this
piece's entire subject is what these three pages serve.** Fetched from this runner with the HTTP client's
default identification, **all four `gov.krd` pages answer 403 at 5,183 bytes** with Cloudflare's *"Sorry,
you have been blocked… The action you just performed triggered the security solution."* Fetched with the
client named, **the same four answer 200** at the four compose-time byte counts, to the digit.

*A verification that re-fetched with the default would have recorded four 403s and reported this ministry
unreachable.* **Ruling #163 pointed at a User-Agent** — and on this piece the stakes are the whole
article: on one reading its five sections are first-party evidence, on the other its subject does not answer
at all. Written into both annotations, here and on the Iraq row.

## 4. The flip cost — measured for the first time, and the method mattered

**This row's cost had never been measured by any run** (the standing ledger said so), and #165's corollary
asks for it at cell 6. It is measured, not estimated, **by importing `qa_annotation_figures` and replacing
exactly one thing — the population** — so the two readings cannot disagree about method, only about which
files they read. That is `font_payload_population.py`'s construction reused.

| | annotation quantities | distinct tokens | **rows owing provenance** |
|---|---|---|---|
| this piece, both editions | **61** | **24** | **13** |
| `2026-12-01-iraq-pisa-2025-one-table-of-fourteen`, both editions | **146** | **50** | **24** |

The thirteen owed here: `0.20`, `1.26`, `100`, `163`, `403`, `1,429`, `1,679`, `2,388`, `2,748`, `5,183`,
`42,427`, `43,825`, `52,434` — **three of which this cell created** (the latency range and the 403), which
is the honest shape of a bill measured after its own repairs rather than before them.

**And measuring it twice caught a method defect worth more than the number.** The first measurement tested
each token against the whole draft file and returned **9** owed here and **23** on the Iraq row. A draft file
carries a *hand-off to the Editor* section that will not be served, and tokens living only there were being
credited as *in the body*. Re-measured against the **served-body boundary** — between the frontmatter and the
hand-off separator — the bills are **13** and **24**. *A provenance bill measured against a draft file
understates itself, because a draft contains a section the reader never sees.* **Binding for the next cell 6
that measures a cost: the operand is the served body, not the file.**

## 5. What this cell did NOT do

- **The news archives behind each tree's `more` link were not walked**, so the piece's nine dated items on
  three landing pages stand as exactly that, and no sentence about a ministry's output is made or tested.
- **No reason is offered or sought for why two trees stopped publishing**, and the piece offers none.
- **The Kurdish mandate sentence is this desk's reading**, not a second channel's, and the piece says so.
  This cell can confirm the sentence is present verbatim and that its content parallels the Arabic; it
  cannot act as the second Kurdish desk, and it does not pretend to.

## 6. The decision

**PASS WITH TWO CORRECTIONS, both applied in both editions in this run** — the latency claim narrowed to
what is true on every reading, and *the same logo* narrowed to *the same logo file*. One addition to both
annotations. One flip cost measured for the first time, and one measurement method corrected in the process.

**The spine is untouched and every count in it reproduced**: three landing pages of one ministry at one
address, nine dated items whose newest are 2026, 2022 and 2022, two mandates where the three pages suggest
three, the minister's name printed in exactly one tree and that tree's newest item four years old, and three
internal spelling inconsistencies, one of them in a page's own title.

**Cell 6 closed. The board now stands at Iraq 6 of 8 and Kurdistan 6 of 8 — level again, and both owing only
the still and the flag.** Cell 7 is next for both, and both bills are now written down.

---

## 7. CELL 7 FILLED — 2026-12-02, by the same evening content run

The still, the og card, the pair in the collection HELD, and **the flip cost paid and proved before any
flag is near moving.** Everything below was measured, not assumed.

### The still

`web/public/stills/2026-12-01-kurdistan-region-three-registers-one-ministry.svg`, 3,427 bytes, **19
`<line>` elements and ZERO `<text>`**, `viewBox="0 0 1200 600"`, paper-cream ground, ink, one kiln-orange
accent, pure line, no fills.

**Its geometry is the piece's own spine and every position in it is derived from a date the register
prints.** The horizontal axis runs 1 January 2022 to 1 January 2027 — **880 pixels for 1,826 days** —
between x = 160 and x = 1040, and five faint uprights at the five New Years declare that scale rather than
leaving it to be inferred. Three rules, one per language tree, at y = 180 (Kurdish), 300 (Arabic) and 420
(English), **all three rising from a single ink upright at x = 160, because all three are served from one
address.** Every tick is a date the page itself carries:

| Rule | Ticks drawn | Dates | x |
|---|---|---|---|
| Kurdish | 3 | 2026-04-10 · 2025-12-22 · 2025-09-08 | 911.81 · 859.28 · 808.67 |
| Arabic | 3 | 2022-10-23 · 2022-10-18 · 2022-04-11 | 302.17 · 299.76 · 208.19 |
| English | 1 | 2022-05-16 | 225.06 |

**The one orange upright is the newest item on any of the three pages, 10 April 2026, and it stands 686.75
pixels to the right of the English rule's only tick** — the dek's *2026, 2022 and 2022* drawn to scale
instead of captioned. **The English rule carries three short strokes stacked above its single tick,
because all three of that page's news items carry that one date**, which is a finding of the piece and not
a decoration.

**Two properties were checked by reading the file rather than by trusting the generator, and the first
draft of the `aria-label` was WRONG.** It said the orange stood *more than seven hundred pixels* to the
right and the gap is 686.75 — a rounding-up in an asset's own served text, repaired before the file was
placed. **And the Arabic rule's two October ticks stand 2.41 pixels apart and merge at this scale**: the
`desc` now says so and says why — the register printed those two items five days apart. *A drawing that
declares its scale can be caught lying by arithmetic; one that does not, cannot.*

### The og card

Generated FROM the still with sharp/librsvg and never drawn a second time (the 2026-08-18 rule), then
decoded byte by byte: **1,491 bytes**, **1200×600**, bit depth 4, colour type 3, **five chunks — IHDR,
PLTE, pHYs, IDAT, IEND — every CRC correct**, a 16-entry palette holding the exact paper-cream
`(250,250,247)`. **The orange quantised to `(216,79,42)`, one unit off `#D94F2A` in red**, and that is
recorded rather than chased: raising the palette ceiling to 24 and then 32 changed nothing, because the
quantiser chose 16 entries either way, and **counted against the population, only 15 of the 58 served
palette cards carry the accent exactly, while most of the other 43 are further off than one unit.** The
orange sits at **x 910–912, y 162–197**, which is the still's x = 911.81 and its 162 → 198 upright arriving
where the geometry says. Ink is **1.28%** of the card and exactly **300 of 600 rows** carry any, which is
the drawn band y 150–449 and nothing outside it.

### The pair, held

Both editions placed in `web/src/content/` with **`approved: false`**, hero `src`, `alt` composed
separately in each language, caption `سكون · The Still · Kurdistan Region`. Build **exit 0**, 26 clean
assertions, **all 12 build-job gates green locally**, and **`find dist -iname "*kurdistan*"` returns
nothing** — no page, no sitemap entry, no feed item, no still and no og card. `qa_pair_frontmatter` CLEAN
with the pair counted as **1 held of 59**.

### The bill, paid and proved

**The cell-6 measurement held exactly when re-run against the PLACED served bodies rather than the draft
files: 61 annotation quantities, 24 distinct tokens, 13 owing provenance** — the same three numbers, which
is the served-body boundary correction of §4 confirming itself on the artefact it was invented for.

All 13 written by hand with the register and clause each was read from. What they are:

| Class | Count | Tokens |
|---|---|---|
| Figures about education | **1** | `100` — and it is the REGISTER's own, inside a headline quoted verbatim from the Arabic page |
| Byte counts of served pages | 3 | `52,434` · `42,427` · `43,825` |
| Character counts this desk extracted | 4 | `2,748` · `1,679` · `2,388` · `1,429` |
| Facts about the instrument, not the register | 4 | `403` · `5,183` · `0.20` · `1.26` |
| This publication's own ruling numbers | 1 | `163` |

**One figure about education in thirteen.** Against Uzbekistan's 1 of 12, Brunei's 3 of 28 and Georgia's
6 of 44, #114's yield over four pieces is now **11 of 97, 11.3%** — and for the fourth time in nine days
the bill contains at least one of Madār's own ruling numbers read as a quantity.

**Then proved, not claimed.** A scratch tree at `/tmp/scratchroot` with `approved: true` set in both
editions and the repository's own three registers copied in unchanged:

```
OK    qa_annotation_figures   — every annotation quantity is in its own body or carries a provenance
CLEAN qa_claim_registers      — every one of 405 cited registers has a dated observation
CLEAN qa_citation_identity    — every one of 283 quotation-bearing registers has a dated reading
```

**405 and 283 — the same two numbers the Iraq flip printed, which means this piece adds ZERO new registers
to either gate.** Its five `gov.krd` URLs were all swept by the Iraq cell-7 emits hours earlier, so the two
archive gates that red the Brunei flip cannot red this one. *Two pieces from one register pay that bill
once; the second one inherits it.*

### One thing the emit found, and it is correct rather than a defect

The network `--emit` reads `https://gov.krd/moe-en/` as **`partial`**: three of its four quoted tokens are
found in the served bytes and the fourth, **`Sorry, you have been blocked`, is absent.** It is absent
because it is not in that response — it is the Cloudflare interstitial this register serves to an
*unnamed* client, quoted in the annotation beside the 403 that carries it, while the instrument fetched the
200.

*A citation-identity row is keyed by URL, and the whole subject of this piece is that one address can serve
more than one document.* The instrument reports the state correctly and the annotation is correct too; what
the pair demonstrates is the boundary of a URL-keyed identity check, which is a thing to know and not a
thing to repair. **No edit was made to make the row go green**, because the quotation is true and hiding it
would cost the reader the finding. The `--check` half, which is what gates, asserts coverage and is CLEAN.

### Where the row stands

**7 of 8. It owes its flag and nothing else**, its bill is paid and tested, its rails name shipped slugs
only by the 2026-11-29 binding, and no held slug stands anywhere in its `related:`.

**One rail was ADDED at this cell, and it could not have been added yesterday:**
`2026-12-01-iraq-pisa-2025-one-table-of-fourteen`, now at the head of this piece's `related:` in both
editions, which shipped a few hours before this cell began. **This row exists because of that piece — it
came out of its cell 4, not out of a slate or a door sweep — and until this evening the edge could not be
written without pointing an eventual approved page at a held slug.** Five rails now, all five shipped and
served. *The 2026-11-29 binding is usually a constraint on what a new piece may name; here the day's own
shipping turned it into a permission.*
