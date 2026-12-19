# Verification verdict — `2026-12-18-adek-twenty-headlines-cut-in-one-edition`

**Cell 6. Edition 10, row 7. Verifier, 2026-12-19, by the SECOND CONTENT RUN of the Dubai day — the
THIRD run to touch this row and the first to take none of cells 2, 3, 4, 5 or 7.**

**Result: PASS WITH ITEMS. Four findings, every one repaired in this run, nothing false left in either
edition. The drawing was NOT changed.**

## Why this desk and not the last one

Cells 2, 3, 4 and 7 were closed by the first content run of this Dubai day; cell 5 by the daily run,
which **declined cell 6 in writing** on the ground that taking it would make four cells in two runs ask
the same questions of the same text. This run is a third desk and took none of the seven cells, so the
independence 2026-09-06 asks for is real rather than nominal. The row's own ledger line named what this
cell must read first — *the four repaired sentences against the two registers named in the AR-gate
column, they being the only figures in the piece that have moved since the Editor's verdict* — and it
was read first.

## The second channel: the instrument, and its control re-run before it was used

Every figure below was re-derived from a **fresh fetch of all 343 addresses at this desk on 2026-12-19**,
one request each, and parsed by **this desk's own byte-level scanner**, written from the HTML5 rule for a
quoted attribute value and sharing no code with cell 2's extractor and none with Python's `html.parser`,
which cells 3 and 5 both used. It is a third route, not a second reading.

**Ruling 12's control was re-run on it, on the day, before any measurement:** a hand-built document whose
`og:title` carries a plain value, an apostrophe, an escaped `&quot;`, an escaped `&#39;` and a bare `"`
— the scanner truncates on **exactly one of the five, the bare one, with the trailing space intact**
(`'A '`). And a second control for the trap cells 3 and 5 each hit: an inline `<svg>` carrying a `<title>`
of its own returns `REAL`, not `REALicon`. *An extractor that over-truncates reads exactly like a register
that truncates; the control is what separates them, and it is re-run rather than cited.*

## What reproduced, to the digit

| claim | this desk, 2026-12-19 |
|---|---|
| index declares / names | **347 entries, 343 distinct**, parsed with an XML parser |
| the surplus of four | **two news items declared twice in both editions**, the same two named in the annotation |
| declared by prefix | **174 `/en` / 173 `/ar-AE`** |
| distinct by prefix | **172 `/en` / 171 `/ar-AE`** |
| serve both channels | **312** |
| of those, DISAGREE | **90** |
| of those, strict prefix | **21** |
| `twitter:title` == `og:title` | **312 of 312, differs on NONE** |
| Arabic / English among the 21 | **20 / 1** |
| cut at a double quotation mark | **18** |
| `og:title` ends in a space | **16** |
| cross-tab | **15 both, 3 quote with no space, 1 space with no quote** — and 2 of the 21 are neither |
| `og:title` is the empty string | **2** |
| longest loss | **103, the book-fair item** |
| second longest | **91, the nurseries item** |
| twin test | **15 identical, 6 differ without truncating, 0 truncate** |
| `&quot;` inside `<title>`, bare mark inside `content` | **18 of 18 and 18 of 18** |
| all nine registers' byte counts | **nine of nine exact**, plus the sitemap's 193,378 |
| figure parity EN / AR | **ZERO EN-only, ZERO AR-only**, boundary-free |
| dek / title caps | EN **192** and AR **194** of 200; EN **47** and AR **42** of 100 |
| flag state (#18) | `approved: false` in BOTH editions, **no stale `approved: true` anywhere on disk** |
| `related:` resolution | both rails approved and served in both editions — **no rail at a 404** |

**THE AR GATE'S FOUR REPAIRS ARE CONFIRMED BY A THIRD INSTRUMENT.** The nurseries item's `<title>` is
**91** code points and the book fair's is **103**; the book fair is the largest of the twenty-one and the
nurseries item the second. All four places the transposition reached — the EN annotation, the AR
annotation and both bodies — now say so.

## The drawing, checked against the register rather than against the brief (row I)

The still's forty rules were read off the file's own coordinates and converted at the `<desc>`'s own six
pixels to the character, and the result was compared to the sweep. **All twenty-one pairs agree with the
register, upper and lower, to the character:**

```
pairs (upper, lower chars from the SVG)   register (title, og:title)
103 / -   91 / -   111/33  104/35  143/77  85/22  90/29  139/82  88/33  97/43
82/30    76/28    123/79   111/74  84/50   79/54  46/22  108/84   84/68  34/21  63/56
losses   103 91 78 69 66 63 61 57 55 54 52 48 44 37 34 25 24 24 16 13 7   — identical both ways
```

Twenty-one pairs confirmed, the pitch 22 with 7 inside a pair, the orange mark **the lower rule of the
14th pair**, that pair's 111/74 **the one English address of the twenty-one**, the longest upper rule 143
reaching x = 1018, the shortest lower rule drawn 21, the last rule at y = 517. *The geometry is exact on
every one of its forty marks. This is a stronger check than row I asks for — row I compares the prose to
the drawing, and this compares the drawing to the world.*

## FINDING 1 — the only reproducible status claim in the piece is wrong, and the cause is an instrument that followed a redirect

**`http 200 on 343 of 343` does not reproduce. `https://www.adek.gov.ae/en/Services` answers 302**, with a
209-byte stub redirecting to `www.tamm.abudhabi`, a different host — **reproduced on three separate
requests at this desk.** The claim stood in three places in English (the sitemap annotation, the body's
opening sentence, the body's final section) and two in Arabic.

**The cause was established rather than guessed, and it is the piece's own subject wearing another
shape.** Following that redirect returns **http 200 from a 4,134-byte document that serves no `<title>`,
no `og:title` and no `twitter:title` at all.** That is exactly why the 314, the 312 and the 31 are
**unaffected**: the landing document contributes no channel either way, so an instrument that followed the
redirect produced identical channel counts and one wrong status. *The piece has a whole section on an
extractor that stopped where the register stops. Its replacement carried a second, unrelated blindness
through to a served annotation — and the blindness was not in the parsing, it was in the fetching.*

**Repaired in five places.** The body now opens *343 distinct addresses, of which 342 answered this desk
directly*, names the one that did not, and says its two-line stub carries no headline of the register's
own in either channel — which is what keeps the 314 and the 31 exactly right rather than merely close. The
final section reads *http 200 on 342 of them and a redirect on the one named at the top.* Both annotations
carry the whole mechanism, the 302, the 209 bytes, the host, the three requests and the 4,134-byte landing
document, so a reader can see why no count moved.

## FINDING 2 — a quotation that contradicts the claim made about it in the same sentence (row B)

Both editions quote the English twin's headline as **`Abu Dhabi's Education Landscape Expands…`** with a
straight apostrophe, **U+0027** — and the clause immediately after it asserts *the only apostrophe in it is
a typographic one, **U+2019**, which is not the character that closes a double-quoted attribute.* The
register serves **U+2019**, confirmed character by character at this desk.

*The sentence is about which character is there. It quotes the other one.* Repaired in both editions to the
register's own byte.

**Why no earlier cell could have caught it, and it is row F rather than carelessness:** the Arabic gate
re-fetched **seven of the nine** `sources[]` registers and says so in writing. This is the eighth — the one
whose figure was never in dispute. *The fact a re-read misses is the one that was never in dispute.*

## FINDING 3 — the asset prose counts the wrong population (row I)

The still's `aria-label` and **both** editions' `hero.alt` read *one pair for each of the twenty-one
addresses where a page's two headlines disagree.* **Ninety addresses disagree; twenty-one truncate** — the
distinction the piece's own second section exists to draw. The same file's `<desc>` says *disagree **by
truncation*** and is right, so the defect is in the three channels no editorial cell is pointed at and not
in the one the illustrator wrote beside the coordinates.

Repaired in all three to *where one of a page's two headlines is a cut-off prefix of the other*. **The
drawing was NOT changed** — forty `<line>` elements before and after, one line of the file different.

## FINDING 4 — two sentences that assert what their own successors decline

The Arabic gate found this class in an Arabic heading twelve hours ago. It recurs twice in the body, in
both editions:

- *Each of those pages carries its headline twice* — false of **31** of the 343, corrected two paragraphs
  later. Repaired to *carry a headline in up to two places* inside finding 1's rewrite.
- *Sixteen of the twenty-one end in a space, which is the trailing space of the word before the quotation
  mark* — true of **15** of the 16, and the next sentence says so. Repaired to *Sixteen … end in a space.
  On fifteen of those it is the trailing space of the word before the quotation mark.*

## Guardrails carried (#19), each named

| ruling | carried |
|---|---|
| 1 — the mechanism may not be asserted without the markup | **YES**, and read in bytes on 18 of 18 at this desk |
| 2 — the population named in the body, in prose | **YES**, and now carries the one address that does not answer |
| 3 — not a bug, a CMS or a policy | **YES** — *it does not say why … was not asked* |
| 4 — the asymmetry not softened into a frequency claim | **YES** — *a count over a population of twenty-one and not a rate about either edition* |
| 5 — count against the population | **YES**, every figure re-derived, and re-derived again here |
| 6 — no occurrence count without its furniture | **n/a**, the piece makes none |
| 7 — apexes declared if a count includes them | **CHECKED AND CARRIED.** Both apex pages are in the index, in the 312 and in the ninety that disagree (`Department of Education and Knowledge` against `Home`), and in **none** of the twenty-one. The body declares its population by naming the index, and the ninety are described as ordinary — which is precisely what the apexes are. No count of the twenty-one includes them. |
| 8 — quote the register's own bytes in both directions | **BREACHED ONCE, finding 2, repaired** |
| 9 — no `href`, `<a `, `</a>` in the body | **YES — 0, 0, 0 in both editions after the repairs**, the redirect stub's own anchor deliberately not quoted |
| 10 — do not retell row 5's or row 6's findings | **YES** |
| no invented traffic | **YES** — *has no way to know* |

## Test 2's named-human limb: failed and accepted, for the second time on this row

Zero named humans. The Editor's verdict accepted this in writing, and this desk agrees for the same
reason: a person quoted on a page whose **markup** is the subject would be decorative in exactly the way
test 2 exists to refuse. Stated, not left blank.

## The flip bill, measured here so cell 8 inherits a number rather than a prediction

Measured by importing `qa_annotation_figures` and replacing only its population, before and after this
cell's repairs:

| | before this cell | after |
|---|---|---|
| annotation quantities, both editions | 130 | **151** |
| annotation-only | 32 | **38** |
| distinct tokens owing provenance | 16 | **19** |
| already in the register for this slug | 0 | **0** |

**So cell 8 owes 19 hand-written provenance rows**, and this cell's own repairs cost **three** of them —
`302`, `209` and `4,134`, every one a coordinate of the redirect finding. The register holds nothing for
this slug yet. *A repair that adds a figure to an annotation re-opens a bill; the Chile flip of 12-15
discovered that at the gate and this one is measured five cells earlier.*

## Build state

`npm run build` **exit 0, all forty gates**, with the pair still held — `qa_held_assets` green, so the
piece contributes no byte. `qa_pair_frontmatter` CLEAN over 93 pairs including this held one.
`qa_register_shape` CLEAN.

## What cell 8 inherits

1. **19 provenance rows**, listed above, none written.
2. **The rail sweep re-taken from disk on the day** — the cell-1 pricing is six days of board movement old,
   and the row's own cell-1 note says the aptest targets are this edition's other ADEK rows, which were
   all held when that note was written and are still held today.
3. The flag is fenced to **2026-12-28**, Edition 10's window.
