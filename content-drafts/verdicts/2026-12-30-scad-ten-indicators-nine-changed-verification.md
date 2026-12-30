# Verification verdict — cell 6

**Piece:** `2026-12-29-scad-ten-indicators-nine-changed` · Edition 10, row 11
**Verifier pass:** 2026-12-30, the FIRST CONTENT RUN of the Dubai day
**Result: FAIL WITH ITEMS — FOUR ITEMS, ALL FOUR APPLIED IN-RUN, IN BOTH EDITIONS.**
**The flag does not move on this verdict; the piece stands at 7 of 8.**

---

## 0 · Why this cell is the whole of this piece's independence, and what that bought

Cells 1 to 5 were closed at **one desk**, and both the Editor's verdict and the Arabic Editor's gate say so
in writing. The Arabic gate wrote this cell's first checks by name rather than leaving them to be inferred,
and named three measurements plus a fourth it added itself. **All four were re-derived here from bytes this
desk fetched itself, and none was inherited.**

The register was re-read at **this** desk on **2026-12-30**: English `https://www.scad.gov.ae/education`
http 200, zero redirects, **426,015 bytes** on two reads twenty seconds apart, sha256 of read 1
`10e5240eca776146`; Arabic `https://www.scad.gov.ae/ar/education` http 200, **431,418 bytes**, sha256
`ea6bdfd42b129f0b`. Rendered with Google Chrome headless at the live address and again from the saved bytes
with `--host-resolver-rules="MAP * 127.0.0.1"` as the control.

**What that re-read vindicated is most of the piece, comprehensively**, and it is listed before the failures
because it is the larger fact:

| re-derived at this desk on 2026-12-30 | result |
|---|---|
| the section is in the fetched bytes of both editions | **confirmed** |
| `class="card"` ten times inside it and **zero** times outside, both editions, both reads | **confirmed** — the Arabic gate's first measurement |
| the live render contains no element carrying `id="scad-ksi-ssr"`, while the rule that hides it is still in the document | **confirmed** — the third measurement |
| the control, scripts unable to load, contains the section with all ten cards | **confirmed** |
| in the control the unrounded figure is present and the rounded one absent | **confirmed on today's figures**: `451163` present, `451.2K` absent |
| `Showing 10 Indicators` twice on each page, **both times outside the section** | **confirmed** |
| the two literals occur **equally** on the two faces | **confirmed** — the fourth measurement, the one the Arabic gate added |
| ten card links inside the section, all ten supplying `ThemeID=213`, both editions | **confirmed** |
| the summary names **five** of the ten and opens *Headline figures according to* | **confirmed** |
| three warning blocks in each edition; English names the failed collection three times, Arabic once; `ThemeID` served in Latin inside the Arabic sentence | **confirmed** |
| the first warning block carries **a line break and four spaces** between `filter` and `publications.` | **confirmed exactly** |
| the section's opening tag, quoted character for character in the body | **confirmed** |

**That last one is worth naming because this desk's own instrument failed on it first.** A literal search for
`Unable to filter publications.` returned **zero**, which reads exactly like a false claim — and the piece had
already said, in its own words, that the string is not printable as one line and is described rather than
reproduced. *The piece was precise and the checker was naive.* Confirmed on a whitespace-tolerant match:
newline plus exactly four spaces, on the first of the three blocks only.

## 1 · What could NOT be confirmed, and it is structural rather than a gap this run could close

**#27 requires every load-bearing figure confirmed twice by independently-routed channels. For this piece
that is impossible after the fact, and the verdict says so rather than claiming a clean trace.**

- **The register no longer serves the figures the piece prints.** Its ten indicators changed between 29 and
  30 December (item 4 below), so none of the ten figures can be re-read at any address.
- **The one channel that could have held 29 December's bytes refused.** `archive.org` returned
  **http 503, "Internet Archive: Temporarily Offline"**, to this desk on 2026-12-30, over both `http` and
  `https`, so no capture of 29 December could even be sought — and the 12 December capture the piece's spine
  rests on **could not be re-read here either**.

So the ten figures of 29 December are confirmed on **one channel only**, the drafting desk's own three reads.
This verdict does not say *cleared*. **What it can say, and does, is that the METHOD was re-run end to end on
fresh bytes and reproduces on every structural claim** — which is a different and weaker assurance than
#27 asks for, and the piece's own prose already carries the right fence for it: *a capture is what was served
at one instant.*

*The lesson is a property of the subject and not of this run: a register that rotates its own content daily
cannot be re-verified, so the drafting desk's capture IS the evidence, and the only protection is that the
capture was taken carefully. Here it was — every structural reading taken on 29 December reproduced on
30 December's bytes, which is the strongest available proxy for trusting the figures taken beside them.*

---

## 2 · The four items

### Item 1 — THE REGISTER EXPLAINS THE BLOCK IN ITS OWN SERVED BYTES, AND THE PIECE REPORTED IT AS UNEXPLAINED. *(Test: non-numeric row A, register; and fairness.)*

A comment stands in the page's own stylesheet, **immediately above a second rule the piece did not find**, in
**both** editions, and it reads:

> `SERVER-RENDERED INDICATORS (scad-seo)` — `Rendered at the end of the body for crawlers and for visitors
> without JavaScript. ksi.js moves these cards into #cardsContainer on load and drops the wrapper, so this
> styling only applies until then.`

**The register states the block's purpose and its mechanism.** The piece spent a section establishing by
headless render what that comment says in prose, and listed among the things it does not establish *what a
reader with scripts disabled is shown* — which is the audience the comment names. Neither edition contained
`scad-seo`, `crawlers`, `ksi.js`, `cardsContainer` or `JavaScript`, anywhere, at any point.

**This is not a defect of fact — every figure the piece prints is correct — it is a defect of fairness, and
it is the kind a reader finds in ten seconds with view-source.** A piece whose finding is that a block is
hidden, which reads that register's stylesheet to prove it, cannot report the hiding as unexplained when the
register's own stylesheet says what the block is for and what removes it.

The cause is measurable and is **#163's family**: the rule-enumeration found the `display:none` rule at byte
**196,181** and stopped. The comment and the second rule sit at byte **221,153** — **25,000 bytes further on
in the same served document**, and 156,000 bytes before the section itself. *An instrument's silence about
what it did not reach is not evidence of absence, and an enumeration that stops at its first match is not an
enumeration.*

**Applied:** both editions now quote the comment where the rule is introduced, say in their own words that it
is the register's account and not this desk's inference, and read everything after it with that in view. The
closing unknowns now distinguish a **statement of purpose** from a **measurement** of what any browser does —
the unknown survives, narrowed and attributed. **And the render confirms the comment**: the container it
names is in the rendered document and the wrapper is not.

### Item 2 — A MEASURED FALSE CLAIM ABOUT THE NUMBER OF RULES. *(Test: the enumeration, #57 / #70.)*

The piece read: *The document carries exactly one stylesheet rule naming the section… Every rule in the
document mentioning that class was enumerated. There is one.* **There are TWO rules whose selector is exactly
`.scad-ksi-ssr`**, in both editions, on both of today's reads, plus **three** further rules naming sibling
classes — the heading, the introduction and the summary, which are precisely the elements the piece itself
describes as being inside the section.

**The load-bearing half survives and was confirmed:** exactly **one** of the two sets a display property, the
second sets `max-width`, `margin` and `padding` and no display property at all, and it stands **later** in the
document than the first — so *nothing later re-shows the section* is true, and is now true for a stated
reason rather than by an exhausted enumeration.

Whether the second rule was present on 29 December cannot be settled at this desk, the archive being down.
It is recorded as unsettled rather than assumed either way. **Both editions now state two rules and name
which one does the work.**

### Item 3 — A THIRD CHANNEL SERVES THE UNROUNDED FIGURES, AND IT SURVIVES THE RENDER. *(Test: register, row A; and scope, axis 4.)*

The piece concluded that the two readings establish *where the unrounded figure is served — in the section,
and not in the grid.* The page carries **three `application/ld+json` blocks, all three outside the section**,
and **one of the three** carries the ten indicators as machine-readable observations with their figures
unrounded — twenty `PropertyValue` entries. **That block is still in the rendered document when the section
is not**: `451163` is in the live render, in structured data, while the visible grid shows `451.2K`.

So a reader or a crawler at the live address reaches the unrounded figures **without the removed block at
all** — and that is the same audience item 1's comment names, which is why the two items belong together.

**Applied in both editions**, and the sentence carries its own correction: *this desk counted the blocks
before writing this sentence, and its own first draft of it said the figures were in all three.*

### Item 4 — THE SET CHANGED AGAIN, IN ONE DAY, AND THE PIECE'S SPINE RESTED ON TWO INSTANTS WHEN THIS DESK HAD THREE. *(Test: vintage, axis 3; clock, row C.)*

**Both of today's reads return the same ten indicators, and exactly ONE of those ten was in the set the piece
read on 29 December.** Two reads twenty seconds apart are identical, so the set is stable within a day.

**The one shared indicator is the same one that was shared with 12 December — `Schools by Region and Sector -
Annually` — and on 30 December it reads 470 Number at reference period 2025, which is what the 12 December
capture gave, and not the 474 at 2026 the piece read on 29 December.** The figure moved and moved back, and
its reference period with it, across three readings eighteen days apart.

Two further things separate the sets. **Today's ten contain a count of students** —
`Students in School Education by Education Stage - Annually` at **451163** People for 2025 — where the piece
states, correctly of its own day, that none of 29 December's ten was one. And **all ten of today's reference
periods fall in 2025** where nine of 29 December's fell in 2026: the literal `Jan 2026`, which the Arabic
gate measured at **eighteen** occurrences on each page, occurs **once** on each page today.

This falsifies nothing. Every claim in the piece is dated to 29 December and read in served text, **and that
discipline is exactly why the piece survives a register that changed under it.** But leaving it out would
have served a piece whose central structural finding rests on two instants when this desk had three, to a
reader who will find a different ten the moment they look.

**Applied:** both editions carry a new dated section giving today's ten in full, the shared indicator and its
reversion, the two separating facts, and the bound — *three readings eighteen days apart give three different
sets of ten under one unchanging label, and this piece does not know how many times the set changed between
any two of them, or on what schedule, or by what rule any ten are chosen.* **What is now measured rather than
inferred from two points is that the set can change inside a single day's distance, and that it is stable
across two reads twenty seconds apart.**

---

## 3 · AND THIS CELL COMMITTED THE PIECE'S OWN DEFECT CLASS WHILE REPAIRING IT

**The first draft of item 4's Arabic table claimed the register's own naming — its column head reads
«المؤشّر كما يُسمّيه السجلّ» — and SEVEN of its ten indicator names were this desk's renderings and not the
Arabic register's strings.** «متوسط حجم الصف» where the register serves «متوسط حجم الفصل»; «الطلبة في التعليم
المدرسي» where it serves «طلاب التعليم المدرسي»; «إتمام» for «إكمال»; «الصفوف حسب النوع» for «الفصول
الدراسية حسب النوع»; two names missing «الأشخاص» and «الطلاب» that the register prints. Three of the ten unit
strings were wrong the same way.

**That is the exact class the Editor's verdict caught at cell 3 and the Arabic Editor's gate caught again at
cell 5 — a claim of verbatim attribution over text the register did not write — committed at the cell whose
job is to catch it, in prose written to repair two other instances of it.** Caught by extracting all ten cards
from the Arabic register's own bytes and comparing field for field. **Repaired, and then asserted by program:
all four columns — figure, unit, name and reference period — of all ten rows now match the Arabic register
exactly, and the English table's ten match the English register exactly.**

*A desk writing about a register's wording reaches for the wording it has been reading all session. The only
thing that catches it is extracting the register's own strings and comparing, and that is cheap enough that
there is no excuse for the three cells it took.*

## 4 · The schema, the rails, the assets and the flag

| | EN | AR |
|---|---|---|
| dek, code points incl. tashkeel | **193** / 200 | **186** / 200 |
| title | 80 / 100 | 70 / 100 |
| `related:` | 4, **all four resolve in both editions and all four targets are `approved: true`** | identical 4 |
| source entries | 9 | 8 — **and the URL SET is identical at six distinct registers**, so no asymmetry is owed to `qa_pair_frontmatter` and none is declared |
| hero still on disk | `web/public/stills/…svg`, 4,450 bytes | same asset |
| og card on disk | `web/public/og/…png`, 1,040 bytes | same asset |
| **flag state (#18)** | **`approved: false`** | **`approved: false`** |
| stale `approved: true` outside the build path | **none for this slug** — both draft copies checked | checked |

The cell-2 and cell-4 draft artefacts in `content-drafts/drafts/` are **left unedited** as the dated record of
what those cells produced; the repairs are applied to the served pair. That follows the 2026-12-09 precedent
this operation already keeps for a corrected bill — *a corrected artefact hides where the defect entered.*

## 5 · The build

`npm run build` with the piece still **held**: the repairs reach no reader until cell 8 moves the flag.

---

**Verdict: FAIL WITH ITEMS, four items, all four applied in-run in both editions.** The piece stands at
**7 of 8** and owes only its flag. **Cell 8 inherits two things in writing:** that the register's figures
cannot be re-verified and the piece's own fence is what carries them, and that **the prose this cell added is
the one part of this piece no second desk has read** — which is said here for the same reason the Arabic gate
said it of its own composition.
