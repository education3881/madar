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
