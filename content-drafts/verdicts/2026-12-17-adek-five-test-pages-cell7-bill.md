# Cell 7 bill — `2026-12-16-adek-five-test-pages`

**2026-12-17 (Asia/Dubai), by the SECOND content run of the 2026-12-17 UTC day — the same run as cell 6,
which 2026-09-06 permits because that rule binds the VERIFIER and not the cell that draws an asset.** The
precedent is one day old and one row away: this edition's row 3 closed cells 6 and 7 in one run on
2026-12-17.

---

## THE STILL

`web/public/stills/2026-12-16-adek-five-test-pages.svg`, 4,441 bytes, **17 ink lines and 2 orange, no
`<text>` element.**

**The drawing is the finding and not a caption of it.** Two groups of five short horizontal rules stand at
the same five heights with a 340-pixel clear band between them. **The left group's five are every one 200
pixels long and their right-hand ends all fall on the single vertical x = 400** — the five English test
pages, which carry one title between them. **The right group's five all begin at x = 740 and every one ends
somewhere else**, at 940, 890, 960, 910 and 930 — the five Arabic pages, which carry five different titles.
**Those endings are deliberately not in the order of the rows and not in any order**, because a monotonic
scatter would read as a series and no length on this page encodes a quantity; the scatter states only that
the five differ where the left group's five do not.

**A shorter mark 18 pixels under a rule means the page serves nursery prose.** The left group carries five,
one under every rule. **The right group carries two, under the fourth and fifth only**, so three of its five
have nothing under them.

**Two orange uprights, each 60 pixels long, run down onto the first rule of each group** — the page the
department's own site map reaches in one redirect. **Under the left one's rule there is a mark and under the
right one's rule there is nothing, and that one difference is the whole piece.**

**FORTY PROSE CLAUSES WERE ASSERTED AGAINST COORDINATES RE-PARSED OUT OF THE WRITTEN FILE, AND NONE FAILED
ON THE FIRST RUN.** The assertion was written before the file was read back, which is the practice this
edition's row 3 established on 2026-12-17 after its own first run failed one clause. Among the forty: that
no line, mark or tick crosses the band at any height (tested over every line in both groups, not asserted);
that the right group's endings are neither ascending nor descending; that x = 300 and x = 840 are the
midpoints of the first rule of their own group; that the margins are 200, 240, 140 and 142; and that
`#D94F2A` occurs exactly once in the file.

---

## THE CARD

`web/public/og/2026-12-16-adek-five-test-pages.png`, **708 bytes**, rendered by
`web/scripts/make-og-card.mjs`, **1200 × 600 — the dimensions the article routes promise in
`og:image:width` and `og:image:height`** — opened and read back with `sharp`. The sibling card drawn
yesterday is 719 bytes, so this one sits inside the corpus's two-colour band rather than near the ~60 KB a
full-colour PNG of the same image costs.

---

## THE PAIR, PLACED HELD — AND THE PAIR GATE CAUGHT TWO DEFECTS THE DRAFTS HAD CARRIED SINCE CELL 2

Both files are in the collection with the hand-off section dropped, the `hero:` block added, and
`approved: false`. `qa_pair_frontmatter` red **twice** on the first run:

**1. `contains_composites` was in the Arabic file and missing from the English one.** The gate's words: *it
is a fact about the piece and the pair disagrees: EN None, AR 'false'.* It had been absent from the English
draft since cell 2 and no cell before this one could see it, **because the gate reads
`web/src/content/**` and a row reaches that directory at cell 7.** Added to both.

**2. The pair cited different registers — 1 EN-only, 1 AR-only, which is #42.** The entry covering the four
other test pages anchors its `url:` on `Public-Nurseries` in English and on `Private-Nurseries` in Arabic,
each edition having picked the page it quotes. **A register either is or is not in the record for a piece,
and that is not a language question.** Repaired by pointing both at `Private-Nurseries` **and adding a
dedicated entry for `Public-Nurseries` in both editions** — the page that carries the ten-nurseries
sentence, which both bodies name in so many words. **14 source entries each, 13 distinct URLs each,
identical sets.** `qa_pair_frontmatter` CLEAN.

---

## THE #114 BILL: MEASURED AGAINST THE PLACED PAIR, PAID, AND PROVED

Measured by importing `qa_annotation_figures` and replacing exactly one name — its population — so the two
readings cannot disagree about method.

**185 annotation quantities · 152 in body · 33 owing · 24 distinct tokens · all 24 written.** Register
**1,424 → 1,448**.

**THE #114 YIELD IS 0 OF 24, AND THIS IS THE THIRD CONSECUTIVE PIECE TO RETURN NONE.** The twenty-four are
**seventeen byte lengths** of documents `curl` transferred, **four served-character counts**, a count of the
index's distinct `<lastmod>` values, a count of how many of its 343 addresses answer 200 — **and `443`,
which is not a quantity at all.** It is the TCP port in the register's own redirect target,
`https://www.adek.gov.ae:443/en/…`, quoted because the explicit `:443` is the register's and not this
desk's, and billed because the character before it is a colon rather than a letter, which puts it inside
#114's digit boundary. **Third instance of that class in this corpus** after the Fe y Alegría `#777` and
this edition's row 3 tatweel codepoint `0640`, and the first that is a port.

**Not one of the twenty-four is a figure about education.** Row 3's cell 7 returned 0 of 10 yesterday and
Edition 09's row 7 returned 0 of 21 the same day. *Three pieces, fifty-five untraced quantities, no yield —
and all three are pieces whose subject is a register's own machinery, which is the honest explanation and
also the reason not to read the run of three as a trend about #114.*

---

## BOTH CITATION GATES: MEASURED ON A FLAGS-FLIPPED WORKTREE AND PAID THERE

A real `git worktree` at `HEAD` with both flags flipped to `approved: true`, which is the only reading that
exists: **every citation instrument is scoped to the approved corpus, so a held pair is invisible to both of
them by construction.**

| | control, flags false | flipped tree, before paying | flipped tree, after paying |
|---|---|---|---|
| `qa_claim_registers --check` | **CLEAN at 487** | **FAIL — 12 cited registers with no row** | **CLEAN at 500** |
| `qa_citation_identity --check` | **CLEAN at 359** | **FAIL — 12 registers with a quoted token and no row** | **CLEAN at 372** |
| `qa_annotation_figures` | **OK** | — | **OK** |

Paid by running each tool's network `--emit` half on the flipped tree and copying the two register files
back; the control on the real tree is **unchanged at 487 and 359** afterwards, which is the proof that
nothing was paid for a piece that is not asking.

**THE ARITHMETIC HAS A THIRTEENTH TERM AND IT IS WORTH THE LINE.** This pair cites **13 distinct
registers** and only **12** owed a row. The thirteenth is `https://www.adek.gov.ae/sitemap.xml`, **already
on file because this edition's row 3 paid it on its own flags-flipped worktree one day earlier** — the
first time in this operation's record that one held row's pre-payment has reduced another held row's bill.
*Two rows of one edition reading the same register is not a coincidence to be noted; it is a cost that
falls once.*

---

## THE PAGE COST, DERIVED BEFORE ANY SITEMAP WAS READ: **+2**

From `web/src/lib/taxonomy.ts:109-114` alone — region at `n >= 1`, topic at `n >= 2 && n < total/2`,
country at `n >= 2` — tallied over the approved corpus twice, with and without the piece:

**38 facets before and 38 after. Nothing crosses a bar in either direction.** `country/United Arab Emirates`
already exists because the approved corpus holds **four** UAE pieces; `region/MENA` exists; and of the two
themes, **`ECE access` stands at 3 and is already above the `n >= 2` floor, while `government-led programs`
stands at 69 against a ceiling of 38.5 and is already above the CEILING**, so it emits no topic page at 69
and emits none at 70 either. The total moving 77 → 78 lifts the ceiling from 38.5 to 39.0 and no theme sits
near either bound. **So the cost is the piece's own two article pages and nothing else.**

**AND THE FIRST DERIVATION WAS WRONG BY TWO FACETS, WHICH IS THE INSTRUMENT DEFECT WORTH RECORDING:** it
read **36** facets where the real tally is 38, because it took a piece's country from `country` alone and
`countriesOf` in that same file is `[p.data.country, ...(p.data.countries ?? [])]`. **The same reading also
reported three UAE pieces where there are four** — which is exactly the claim the 2026-12-17 daily run
corrected in this row's own cell-3 hand-off, arrived at a second time by a second wrong instrument. *A
facet tally that does not read the field the facet is built from will agree with itself every time it is
run; this is the cell-2 `related:`-block defect in a different column of the same file.* Re-derived with
`countries` included: 38 and 38, matching row 3's cell-7 bill to the digit.

---

## THE WHOLE FLIP COMMIT WAS BUILT, AND THE ONE GATE THIS CELL CANNOT PRE-PAY RED EXACTLY AS PREDICTED

`npm run build` on the flags-flipped worktree, with **no reciprocal rails written**, because this row's
rails must be re-priced at cell 8 against the board of 28 December and rails written today would measure a
board that will not exist.

- **Sitemap 240 → 242**, at exactly the **+2** derived above before any sitemap was read.
- **Approved pages 154 → 156.**
- **All 28 postbuild assertions green. Eleven of the twelve build-job gates green.**
- **The twelfth is `qa_body_links`, red with exactly two rows — `[en]` and `[ar]`,
  *no piece points at it*.** That is its INBOUND limb, minimum one, and it is the one gate no cell 7 of this
  operation can pre-pay: a rail into a piece is written by the flip commit or after it.
- **Control: the same tree with the flags false builds exit 0 on all forty, sitemap 240**, which is the live
  origin's own count — so the held pair contributes no page, no sitemap entry and no bytes.

---

## AND THE FLIPPED BUILD FOUND A SERVED DEFECT THAT NO EARLIER CELL COULD HAVE SEEN

**The first flipped build red `qa_chrome_links`, not `qa_body_links`: *2 pointer(s) leave the base path
/madar and land on the host root, where this site does not exist* — one per edition, both
`-> /Education-System/NurseriesTest`.**

The cause is this piece's own central quotation. The body reproduced the register's anchor verbatim inside
a code span, and the renderer escapes the `<` as `&#x3C;` **and leaves the rest of the tag literal**, so the
served bytes of both article pages carry the string `href="/Education-System/NurseriesTest"`. **A browser
builds no anchor from it — it is text inside `<code>` — and a regex over attributes cannot tell a quoted tag
from a live one.** The gate is reading a string that is not a pointer, and it reds the build either way,
which blocks a deploy.

**Repaired by DESCRIBING the tag instead of reproducing it, in four places** — both bodies and both
annotations. The three values are each still quoted and still literal: the element is an anchor, its `title`
attribute reads `Nurseries`, its `href` attribute reads `/Education-System/NurseriesTest`. **The body now
says why in its own sentence**, because the reason is itself a fact about this publication: *a page of this
publication that reproduced the tag would serve that address as an attribute of its own.*

**And the annotation's copy was HALF-escaped, which is why the 2026-12-16 rule passed over it.** It carried
a literal `<a title=… href=…>` opening tag and an escaped `&lt;/a&gt;` closing one. Cell 5 swept 38 raw tags
in the two annotations and reported all 38 escaped; **this one was escaped at its end and raw at its
beginning, and a sweep counting escaped tags counts it as escaped.** *The 2026-12-16 rule asks whether the
markup in an annotation is escaped, and the question a flipped build asks instead is whether the SERVED
BYTES contain an attribute — which is the only question `qa_chrome_links` can hear.*

*This is the second time in two days that a cell-7 flipped build has found something no editorial cell
could: row 3's found an Arabic edition citing an English URL. **Three cells read this body against the
registers and none of them builds a page**, and what red here is a property of the rendered document.*

---

## WHAT CELL 8 IS OWED

1. **Re-price the rails from disk on the day.** All four current targets were verified at margin 1 or better
   on 2026-12-16 and **cell 2's own record says to expect to replace all four**: the flag cannot move before
   2026-12-28, eleven rows are scheduled to ship before then, and each becomes a fresh target with room near
   two and demand zero. *A rail cap is a property of the board on the day.*
2. **Write at least ONE reciprocal rail in both editions in the flip commit.** `qa_body_links`'s inbound
   limb is measured red here, by name, with the control green either side — not reasoned about.
3. **Re-derive the page cost on the day**, because +2 is a delta of this piece and 38 is a property of the
   whole approved corpus, which eleven other ships will move. *The delta is the piece's; the absolute never
   was.*
4. **Nothing else.** The #114 bill is paid and proved, both citation gates are paid and proved, the
   vocabulary cost is zero (`United Arab Emirates` at `i18n-geo.ts:85`, `ECE access` at 147 and
   `government-led programs` at 154, all three checked), and the registry row is not touched by an
   `edition: 10` piece shipping inside Edition 10's own week.

**THE FLAG MAY NOT MOVE BEFORE 2026-12-28.**
